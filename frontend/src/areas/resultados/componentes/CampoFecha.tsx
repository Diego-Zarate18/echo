"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { IconoAlerta, IconoCalendario, IconoChevronDerecha } from "@/componentes/ui/iconos/iconos";

const ZONA_HORARIA = "America/Mexico_City";
const FORMATO_MES = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric", timeZone: "UTC" });
const FORMATO_DIA_LARGO = new Intl.DateTimeFormat("es-MX", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const DIAS_SEMANA = [
  ["L", "lunes"],
  ["M", "martes"],
  ["M", "miércoles"],
  ["J", "jueves"],
  ["V", "viernes"],
  ["S", "sábado"],
  ["D", "domingo"],
] as const;

type Dia = { a: number; m: number; d: number };

const aFecha = ({ a, m, d }: Dia) => new Date(Date.UTC(a, m - 1, d));
const deFecha = (f: Date): Dia => ({ a: f.getUTCFullYear(), m: f.getUTCMonth() + 1, d: f.getUTCDate() });
const aIso = ({ a, m, d }: Dia) => `${String(a).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const aTexto = ({ a, m, d }: Dia) => `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${String(a).padStart(4, "0")}`;
const sumarDias = (dia: Dia, n: number) => deFecha(new Date(aFecha(dia).getTime() + n * 86_400_000));

/** Cambia de mes sin salirse del último día del mes de llegada (31 de enero + 1 mes = 28 de febrero). */
function sumarMeses(dia: Dia, n: number): Dia {
  const indice = dia.a * 12 + (dia.m - 1) + n;
  const a = Math.floor(indice / 12);
  const m = (indice % 12) + 1;
  const ultimo = new Date(Date.UTC(a, m, 0)).getUTCDate();
  return { a, m, d: Math.min(dia.d, ultimo) };
}

/** Día de hoy en la hora de México (INV-03), no en la del navegador. */
function hoyEnMexico(): Dia {
  const [a, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: ZONA_HORARIA, year: "numeric", month: "2-digit", day: "2-digit" })
    .format(new Date())
    .split("-")
    .map(Number);
  return { a, m, d };
}

/** Lee «DD/MM/AAAA» y devuelve el día solo si existe en el calendario. */
function leerDia(texto: string): Dia | null {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto);
  if (!partes) return null;
  const dia = { a: Number(partes[3]), m: Number(partes[2]), d: Number(partes[1]) };
  const real = deFecha(aFecha(dia));
  return real.a === dia.a && real.m === dia.m && real.d === dia.d ? dia : null;
}

/** Máscara: deja solo dígitos (máximo 8) y pone las diagonales sola; «1212121211» queda «12/12/1212». */
function aplicarMascara(crudo: string): string {
  const digitos = crudo.replace(/\D/g, "").slice(0, 8);
  if (digitos.length <= 2) return digitos;
  if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
  return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
}

function mensajeDeError(texto: string): string {
  if (!texto) return "";
  if (texto.length < 10) return "Completa la fecha: DD/MM/AAAA.";
  return leerDia(texto) ? "" : "Esa fecha no existe. Revisa el día y el mes.";
}

type PropsCampoFecha = {
  /** Nombre del campo en el formulario («desde», «hasta»). */
  nombre: string;
  etiqueta: string;
  /** Valor inicial en DD/MM/AAAA, o «». */
  valorInicial: string;
  /** Hacia dónde se abre el calendario, para que no se salga de la tarjeta. */
  alinear?: "inicio" | "fin";
  /** Campo del mismo formulario con el que empieza el rango: esta fecha no puede ser anterior a la suya («Hasta» frente a «Desde»). */
  noAntesDe?: { nombre: string; etiqueta: string };
};

/** Avisa a los demás campos de fecha del formulario que cambió una fecha, para que revisen el rango. */
const EVENTO_CAMBIO = "echo:cambio-de-fecha";

const claseCampo =
  "h-12 w-full rounded-fila border-[1.5px] bg-superficie-elevada pl-3 pr-12 text-menor text-marca-cafe focus-visible:border-marca-bosque focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marca-bosque";
const claseNavegar =
  "inline-flex size-11 items-center justify-center rounded-full text-marca-cafe hover:bg-superficie-hundida focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marca-bosque";
const claseAccion =
  "inline-flex min-h-11 items-center rounded-full px-4 font-titulo text-detalle font-bold text-marca-cafe underline underline-offset-4 hover:bg-superficie-hundida focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marca-bosque";

/**
 * Fecha de un filtro: se escribe con máscara DD/MM/AAAA o se elige en un calendario propio (en español, lunes primero).
 * El campo es de texto y se manda en el formulario GET, así que sin JavaScript sigue funcionando como antes;
 * con JavaScript avisa en el momento si la fecha no existe, en vez de ignorarla (WCAG 3.3.1).
 */
export function CampoFecha({ nombre, etiqueta, valorInicial, alinear = "inicio", noAntesDe }: PropsCampoFecha) {
  const id = useId();
  const idError = `${id}-error`;
  const idCalendario = `${id}-calendario`;
  const [texto, setTexto] = useState(valorInicial);
  const [error, setError] = useState("");
  const [abierto, setAbierto] = useState(false);
  const [mes, setMes] = useState<Dia>({ a: 2026, m: 1, d: 1 });
  const [foco, setFoco] = useState<Dia>({ a: 2026, m: 1, d: 1 });
  const [hoy, setHoy] = useState<Dia>({ a: 2026, m: 1, d: 1 });
  const entrada = useRef<HTMLInputElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const contenedor = useRef<HTMLDivElement>(null);
  const enfocarDia = useRef(false);
  const textoActual = useRef(texto);
  // El envío y la salida del campo leen el texto desde un ref: se actualiza en un efecto, no al renderizar.
  useEffect(() => {
    textoActual.current = texto;
    entrada.current?.form?.dispatchEvent(new Event(EVENTO_CAMBIO));
  }, [texto]);

  /** Formato y día existente; si es el final de un rango, que no quede antes del inicio. */
  function validar(valor: string): string {
    const aviso = mensajeDeError(valor);
    if (aviso || !valor || !noAntesDe) return aviso;
    const otro = entrada.current?.form?.elements.namedItem(noAntesDe.nombre);
    const inicio = otro instanceof HTMLInputElement ? leerDia(otro.value) : null;
    const fin = leerDia(valor);
    return inicio && fin && aIso(fin) < aIso(inicio) ? `No puede ser anterior a «${noAntesDe.etiqueta}» (${aTexto(inicio)}).` : "";
  }
  const validarActual = useRef(validar);
  useEffect(() => {
    validarActual.current = validar;
  });

  // Si ya hay un aviso y cambia la otra fecha del rango, se vuelve a revisar (y se quita si ya quedó bien).
  useEffect(() => {
    const formulario = entrada.current?.form;
    if (!formulario) return;
    const alCambiar = () => setError((previo) => (previo ? validarActual.current(textoActual.current) : previo));
    formulario.addEventListener(EVENTO_CAMBIO, alCambiar);
    return () => formulario.removeEventListener(EVENTO_CAMBIO, alCambiar);
  }, []);

  // Al enviar el formulario con una fecha mal escrita, se avisa y se detiene el envío.
  useEffect(() => {
    const formulario = entrada.current?.form;
    if (!formulario) return;
    const alEnviar = (evento: SubmitEvent) => {
      const aviso = validarActual.current(textoActual.current);
      if (!aviso) return;
      setError(aviso);
      if (!evento.defaultPrevented) entrada.current?.focus();
      evento.preventDefault();
    };
    formulario.addEventListener("submit", alEnviar);
    return () => formulario.removeEventListener("submit", alEnviar);
  }, []);

  // El foco pasa al día cuando se abre el calendario o se navega con el teclado, no al cambiar de mes con los botones.
  useEffect(() => {
    if (!abierto || !enfocarDia.current) return;
    enfocarDia.current = false;
    contenedor.current?.querySelector<HTMLButtonElement>(`[data-dia="${aIso(foco)}"]`)?.focus();
  }, [abierto, foco, mes]);

  function cambiarTexto(nuevo: string) {
    const conMascara = aplicarMascara(nuevo);
    setTexto(conMascara);
    // El aviso se quita en cuanto la fecha queda bien; uno nuevo solo aparece al enviar o al elegir en el calendario.
    if (error && !validar(conMascara)) setError("");
  }

  function abrir() {
    const base = leerDia(texto) ?? hoyEnMexico();
    setHoy(hoyEnMexico());
    setMes(base);
    setFoco(base);
    enfocarDia.current = true;
    setAbierto(true);
  }

  function cerrar(devolverFoco: boolean) {
    setAbierto(false);
    if (devolverFoco) boton.current?.focus();
  }

  function elegir(dia: Dia) {
    setTexto(aTexto(dia));
    setError(validar(aTexto(dia)));
    cerrar(true);
  }

  function moverFoco(nuevo: Dia) {
    enfocarDia.current = true;
    setFoco(nuevo);
    setMes(nuevo);
  }

  function alTeclear(evento: KeyboardEvent<HTMLDivElement>) {
    if (evento.key === "Escape" && abierto) {
      evento.preventDefault();
      cerrar(true);
      return;
    }
    if (!(evento.target instanceof HTMLElement) || !evento.target.dataset.dia) return;
    const dia = foco;
    const pasos: Record<string, Dia> = {
      ArrowLeft: sumarDias(dia, -1),
      ArrowRight: sumarDias(dia, 1),
      ArrowUp: sumarDias(dia, -7),
      ArrowDown: sumarDias(dia, 7),
      Home: sumarDias(dia, -((new Date(aFecha(dia)).getUTCDay() + 6) % 7)),
      End: sumarDias(dia, 6 - ((new Date(aFecha(dia)).getUTCDay() + 6) % 7)),
      PageUp: sumarMeses(dia, evento.shiftKey ? -12 : -1),
      PageDown: sumarMeses(dia, evento.shiftKey ? 12 : 1),
    };
    const destino = pasos[evento.key];
    if (!destino) return;
    evento.preventDefault();
    moverFoco(destino);
  }

  const primero = new Date(Date.UTC(mes.a, mes.m - 1, 1));
  const huecos = (primero.getUTCDay() + 6) % 7;
  const total = new Date(Date.UTC(mes.a, mes.m, 0)).getUTCDate();
  const semanas: (number | null)[][] = [];
  const celdas = [...Array<null>(huecos).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)];
  while (celdas.length % 7) celdas.push(null);
  for (let i = 0; i < celdas.length; i += 7) semanas.push(celdas.slice(i, i + 7));
  const elegido = leerDia(texto);
  const nombreMes = FORMATO_MES.format(primero);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-detalle font-bold text-marca-cafe">
        {etiqueta}
        <span className="sr-only"> (día, mes y año)</span>
      </label>
      <div
        ref={contenedor}
        className="relative"
        onKeyDown={alTeclear}
        onBlur={(evento) => {
          const siguiente = evento.relatedTarget as Node | null;
          if (siguiente && contenedor.current?.contains(siguiente)) return;
          setAbierto(false);
          // Al salir solo se actualiza un aviso que ya estaba. Uno nuevo aparece al enviar: si apareciera aquí, en móvil
          // empujaría «Aplicar» hacia abajo entre que se presiona y se suelta, y el toque se perdería.
          setError((previo) => (previo ? validar(textoActual.current) : previo));
        }}
      >
        {/* Texto y no type="date": el selector nativo sigue el idioma del navegador (mm/dd/yyyy en inglés). */}
        <input
          ref={entrada}
          id={id}
          type="text"
          inputMode="numeric"
          name={nombre}
          placeholder="DD/MM/AAAA"
          autoComplete="off"
          maxLength={10}
          value={texto}
          onChange={(evento) => cambiarTexto(evento.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? idError : undefined}
          className={`${claseCampo} ${error ? "border-estado-riesgosa" : "border-texto-secundario"}`}
        />
        <button
          ref={boton}
          type="button"
          onMouseDown={(evento) => evento.preventDefault()}
          onClick={() => (abierto ? cerrar(false) : abrir())}
          aria-haspopup="dialog"
          aria-expanded={abierto}
          aria-controls={abierto ? idCalendario : undefined}
          className="absolute top-1/2 right-1 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full text-marca-cafe hover:bg-superficie-hundida focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marca-bosque"
        >
          <IconoCalendario className="size-6" />
          <span className="sr-only">Elegir fecha en el calendario: {etiqueta}</span>
        </button>

        {abierto ? (
          <div
            id={idCalendario}
            role="dialog"
            aria-label={`Calendario: ${etiqueta}`}
            onMouseDown={(evento) => evento.preventDefault()}
            className={`absolute top-full z-30 mt-2 w-76 max-w-[calc(100vw-3rem)] rounded-tarjeta border border-marca-cafe/10 bg-superficie-elevada p-3 shadow-barra ${alinear === "fin" ? "right-0" : "left-0"}`}
          >
            <div className="flex items-center justify-between">
              <button type="button" onClick={() => setMes(sumarMeses(mes, -1))} className={claseNavegar}>
                <IconoChevronDerecha className="size-5 rotate-180" />
                <span className="sr-only">Mes anterior</span>
              </button>
              <p aria-live="polite" className="font-titulo text-menor font-extrabold text-marca-cafe capitalize">
                {nombreMes}
              </p>
              <button type="button" onClick={() => setMes(sumarMeses(mes, 1))} className={claseNavegar}>
                <IconoChevronDerecha className="size-5" />
                <span className="sr-only">Mes siguiente</span>
              </button>
            </div>
            <table role="grid" aria-label={nombreMes} className="mt-1 w-full border-separate border-spacing-0.5 text-center">
              <thead>
                <tr>
                  {DIAS_SEMANA.map(([inicial, nombreDia]) => (
                    <th key={nombreDia} scope="col" abbr={nombreDia} className="h-8 text-nota font-bold text-texto-secundario">
                      <span aria-hidden="true">{inicial}</span>
                      <span className="sr-only">{nombreDia}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {semanas.map((semana, indice) => (
                  <tr key={indice}>
                    {semana.map((numero, columna) => {
                      if (numero === null) return <td key={columna} />;
                      const dia = { a: mes.a, m: mes.m, d: numero };
                      const iso = aIso(dia);
                      const esElegido = elegido !== null && aIso(elegido) === iso;
                      const esHoy = aIso(hoy) === iso;
                      const esFoco = aIso(foco) === iso || (foco.a !== mes.a || foco.m !== mes.m ? numero === 1 : false);
                      return (
                        <td key={columna}>
                          <button
                            type="button"
                            data-dia={iso}
                            tabIndex={esFoco ? 0 : -1}
                            aria-label={FORMATO_DIA_LARGO.format(aFecha(dia))}
                            aria-pressed={esElegido}
                            aria-current={esHoy ? "date" : undefined}
                            onClick={() => elegir(dia)}
                            className={`inline-flex size-10 items-center justify-center rounded-full text-detalle font-bold focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-marca-bosque ${
                              esElegido
                                ? "bg-marca-cafe text-marca-crema"
                                : `text-marca-cafe hover:bg-superficie-hundida ${esHoy ? "border-[1.5px] border-marca-bosque" : ""}`
                            }`}
                          >
                            {numero}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-1 flex items-center justify-between">
              <button type="button" onClick={() => elegir(hoy)} className={claseAccion}>
                Hoy
              </button>
              <button
                type="button"
                onClick={() => {
                  setTexto("");
                  setError("");
                  cerrar(true);
                }}
                className={claseAccion}
              >
                Borrar
              </button>
            </div>
          </div>
        ) : null}
      </div>
      {error ? (
        <p id={idError} role="alert" className="flex items-start gap-1.5 text-detalle font-bold text-estado-riesgosa">
          <IconoAlerta className="mt-0.5 size-4" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
