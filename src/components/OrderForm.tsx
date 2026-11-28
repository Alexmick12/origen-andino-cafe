"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Check, Minus, Plus, Send, Trash2, X } from "lucide-react";
import { useOrder } from "@/context/OrderContext";
import {
  coffees,
  getCoffeeById,
  requestTypes,
  weightOptions,
} from "@/data/coffees";
import {
  formatAltitude,
  formatCOP,
  getCoffeePrice,
} from "@/lib/coffee";
import type {
  CartItem,
  CoffeeProduct,
  GrindType,
  OrderFormData,
  RequestType,
  WeightOption,
} from "@/types/coffee";

type FieldName = "fullName" | "phone" | "city" | "address" | "requestType";

type TouchedState = Record<FieldName, boolean>;

interface OrderLine {
  item: CartItem;
  coffee: CoffeeProduct;
  unitPrice: number;
  lineTotal: number;
}

interface ConfirmationLine {
  name: string;
  origin: string;
  grind: GrindType;
  weight: WeightOption;
  quantity: number;
  lineTotal: number;
}

interface Confirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  requestType: RequestType;
  lines: ConfirmationLine[];
  total: number;
}

const initialForm: OrderFormData = {
  fullName: "",
  phone: "",
  city: "",
  address: "",
  requestType: "Pedido Directo",
  notes: "",
};

const initialTouched: TouchedState = {
  fullName: false,
  phone: false,
  city: false,
  address: false,
  requestType: false,
};

const defaultWeight = weightOptions[0].value;

function inputClass(invalid: boolean): string {
  return `mt-1.5 w-full rounded-xl border bg-crema px-3.5 py-3 text-sm text-cafe placeholder:text-cafe/75 ${
    invalid ? "border-terracota" : "border-cafe/15"
  }`;
}

function validateField(field: FieldName, form: OrderFormData): string {
  switch (field) {
    case "fullName":
      return form.fullName.trim().length >= 3
        ? ""
        : "Ingresa tu nombre completo (mínimo 3 caracteres).";
    case "phone":
      return /^3\d{9}$/.test(form.phone.replace(/\D/g, ""))
        ? ""
        : "Ingresa un celular colombiano de 10 dígitos que empiece por 3.";
    case "city":
      return form.city.trim().length >= 2
        ? ""
        : "Ingresa la ciudad de entrega.";
    case "address":
      return form.address.trim().length >= 5
        ? ""
        : "Ingresa una dirección de entrega válida.";
    case "requestType":
      return requestTypes.includes(form.requestType)
        ? ""
        : "Selecciona un tipo de solicitud.";
  }
}

function generateOrderNumber(): string {
  return `#OAC-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function OrderForm() {
  const { items, itemCount, addItem, updateQuantity, removeItem, clearCart } =
    useOrder();

  const [form, setForm] = useState<OrderFormData>(initialForm);
  const [touched, setTouched] = useState<TouchedState>(initialTouched);
  const [submitted, setSubmitted] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [emptySelection, setEmptySelection] = useState(() => ({
    coffeeId: coffees[0].id,
    grind: coffees[0].availableGrinds[0],
    weight: defaultWeight,
  }));
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const lines = useMemo<OrderLine[]>(
    () =>
      items.flatMap((item) => {
        const coffee = getCoffeeById(item.coffeeId);
        if (!coffee) return [];

        const unitPrice = getCoffeePrice(coffee, item.weight);
        return [
          {
            item,
            coffee,
            unitPrice,
            lineTotal: unitPrice * item.quantity,
          },
        ];
      }),
    [items],
  );

  const total = useMemo(
    () => lines.reduce((sum, line) => sum + line.lineTotal, 0),
    [lines],
  );

  const errors = useMemo(
    () => ({
      fullName: validateField("fullName", form),
      phone: validateField("phone", form),
      city: validateField("city", form),
      address: validateField("address", form),
      requestType: validateField("requestType", form),
    }),
    [form],
  );

  const hasErrors = Object.values(errors).some(Boolean);
  const selectedCoffee = getCoffeeById(emptySelection.coffeeId) ?? coffees[0];

  const showError = (field: FieldName): boolean =>
    (touched[field] || submitted) && Boolean(errors[field]);

  const setField = <K extends keyof OrderFormData>(
    field: K,
    value: OrderFormData[K],
  ) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleChange = (
    field: FieldName,
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const rawValue = event.target.value;
    const value = field === "phone" ? rawValue.replace(/\D/g, "").slice(0, 10) : rawValue;

    if (field === "requestType") {
      setField("requestType", value as RequestType);
      return;
    }

    setField(field, value);
  };

  const handleBlur = (field: FieldName) => {
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);

    if (hasErrors || lines.length === 0) return;

    setConfirmation({
      orderNumber: generateOrderNumber(),
      customerName: form.fullName.trim(),
      phone: form.phone,
      city: form.city.trim(),
      address: form.address.trim(),
      requestType: form.requestType,
      total,
      lines: lines.map((line) => ({
        name: line.coffee.name,
        origin: line.coffee.origin,
        grind: line.item.grind,
        weight: line.item.weight,
        quantity: line.item.quantity,
        lineTotal: line.lineTotal,
      })),
    });

    setForm(initialForm);
    setTouched(initialTouched);
    setSubmitted(false);
    setEmptySelection({
      coffeeId: coffees[0].id,
      grind: coffees[0].availableGrinds[0],
      weight: defaultWeight,
    });
    clearCart();
  };

  useEffect(() => {
    if (!confirmation) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setConfirmation(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [confirmation]);

  return (
    <section id="pedido" className="border-t border-cafe/10 bg-white/40 py-20 sm:py-24">
      <div className="container-andino">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-terracota-dark">
            Tu pedido
          </span>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-cafe sm:text-4xl">
            Cuéntanos a dónde llega tu café.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-cafe/75 sm:text-base">
            Ajusta cantidades, confirma tus datos y te responderemos por WhatsApp
            con la disponibilidad del lote.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="min-w-0 rounded-3xl border border-cafe/10 bg-crema p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-serif text-xl text-cafe">Resumen del pedido</h3>
              <span className="rounded-full bg-verde/10 px-3 py-1 text-xs font-semibold text-verde">
                {itemCount} {itemCount === 1 ? "ítem" : "ítems"}
              </span>
            </div>

            {lines.length > 0 ? (
              <ul className="mt-5 space-y-4">
                {lines.map((line) => (
                  <li
                    key={line.item.id}
                    className="rounded-2xl border border-cafe/10 bg-white/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-cafe">
                          {line.coffee.name}
                        </p>
                        <p className="truncate text-xs text-cafe/75">
                          {line.coffee.origin} · {formatAltitude(line.coffee.altitude)}
                        </p>
                        <p className="mt-1 text-xs text-verde">
                          {line.item.grind} · {line.item.weight} g
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(line.item.id)}
                        aria-label={`Eliminar ${line.coffee.name} del pedido`}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-cafe/75 hover:bg-terracota/10 hover:text-terracota-dark"
                      >
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(line.item.id, line.item.quantity - 1)
                          }
                          aria-label={`Reducir cantidad de ${line.coffee.name}`}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-cafe/15 text-cafe hover:border-terracota hover:text-terracota-dark"
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span
                          className="min-w-8 text-center text-sm font-semibold"
                          aria-label={`Cantidad de ${line.coffee.name}: ${line.item.quantity}`}
                        >
                          {line.item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(line.item.id, line.item.quantity + 1)
                          }
                          aria-label={`Aumentar cantidad de ${line.coffee.name}`}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-cafe/15 text-cafe hover:border-terracota hover:text-terracota-dark"
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                      <div className="text-right">
                        <span className="block text-[11px] text-cafe/75">
                          {formatCOP(line.unitPrice)} / unidad
                        </span>
                        <span className="font-semibold text-cafe">
                          {formatCOP(line.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-5 rounded-2xl border border-dashed border-cafe/20 bg-white/50 p-4">
                <p className="text-sm font-semibold text-cafe">Pedido vacío</p>
                <p className="mt-1 text-xs text-cafe/75">
                  Elige un café para comenzar.
                </p>

                <div className="mt-4 space-y-3">
                  <div>
                    <label
                      htmlFor="empty-coffee"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-cafe/75"
                    >
                      Café
                    </label>
                    <select
                      id="empty-coffee"
                      value={emptySelection.coffeeId}
                      onChange={(event) => {
                        const coffee =
                          getCoffeeById(event.target.value) ?? coffees[0];
                        setEmptySelection((current) => ({
                          ...current,
                          coffeeId: coffee.id,
                          grind: coffee.availableGrinds[0],
                        }));
                      }}
                      className={inputClass(false)}
                    >
                      {coffees.map((coffee) => (
                        <option key={coffee.id} value={coffee.id}>
                          {coffee.name} — {coffee.origin}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="min-w-0">
                      <label
                        htmlFor="empty-grind"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-cafe/75"
                      >
                        Molienda
                      </label>
                      <select
                        id="empty-grind"
                        value={emptySelection.grind}
                        onChange={(event) =>
                          setEmptySelection((current) => ({
                            ...current,
                            grind: event.target.value as GrindType,
                          }))
                        }
                        className={inputClass(false)}
                      >
                        {selectedCoffee.availableGrinds.map((grind) => (
                          <option key={grind} value={grind}>
                            {grind}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="empty-weight"
                        className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-cafe/75"
                      >
                        Presentación
                      </label>
                      <select
                        id="empty-weight"
                        value={emptySelection.weight}
                        onChange={(event) =>
                          setEmptySelection((current) => ({
                            ...current,
                            weight: Number(event.target.value) as WeightOption,
                          }))
                        }
                        className={inputClass(false)}
                      >
                        {weightOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addItem({
                      coffeeId: selectedCoffee.id,
                      grind: emptySelection.grind,
                      weight: emptySelection.weight,
                    })
                  }
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-verde px-4 py-2.5 text-sm font-semibold text-verde hover:bg-verde hover:text-crema"
                >
                  <Plus size={15} aria-hidden="true" />
                  Agregar al pedido
                </button>

                {submitted && lines.length === 0 && (
                  <p role="alert" className="mt-3 text-xs font-medium text-terracota-dark">
                    Agrega al menos un café antes de enviar el pedido.
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-cafe/10 pt-5">
              <span className="text-sm font-medium text-cafe/75">Total estimado</span>
              <span className="font-serif text-2xl text-cafe">
                {formatCOP(total)}
              </span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="min-w-0 rounded-3xl border border-cafe/10 bg-crema p-5 sm:p-7"
          >
            <h3 className="font-serif text-xl text-cafe">Datos de contacto</h3>
            <p className="mt-1 text-xs text-cafe/75">
              Todos los campos son obligatorios.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-semibold text-cafe/70">
                  Nombre completo
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Tu nombre y apellido"
                  value={form.fullName}
                  onChange={(event) => handleChange("fullName", event)}
                  onBlur={() => handleBlur("fullName")}
                  aria-invalid={showError("fullName")}
                  aria-describedby={showError("fullName") ? "fullName-error" : undefined}
                  className={inputClass(showError("fullName"))}
                />
                {showError("fullName") && (
                  <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-terracota-dark">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-cafe/70">
                  Celular / WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  inputMode="numeric"
                  pattern="3[0-9]{9}"
                  maxLength={10}
                  autoComplete="tel"
                  placeholder="3001234567"
                  value={form.phone}
                  onChange={(event) => handleChange("phone", event)}
                  onBlur={() => handleBlur("phone")}
                  aria-invalid={showError("phone")}
                  aria-describedby={`phone-hint${showError("phone") ? " phone-error" : ""}`}
                  className={inputClass(showError("phone"))}
                />
                <p id="phone-hint" className="mt-1.5 text-[11px] text-cafe/75">
                  10 dígitos, empieza por 3.
                </p>
                {showError("phone") && (
                  <p id="phone-error" role="alert" className="mt-1 text-xs text-terracota-dark">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-semibold text-cafe/70">
                  Ciudad
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  autoComplete="address-level2"
                  placeholder="Medellín"
                  value={form.city}
                  onChange={(event) => handleChange("city", event)}
                  onBlur={() => handleBlur("city")}
                  aria-invalid={showError("city")}
                  aria-describedby={showError("city") ? "city-error" : undefined}
                  className={inputClass(showError("city"))}
                />
                {showError("city") && (
                  <p id="city-error" role="alert" className="mt-1.5 text-xs text-terracota-dark">
                    {errors.city}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-xs font-semibold text-cafe/70">
                  Dirección de entrega
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  autoComplete="street-address"
                  placeholder="Calle 10 # 20-30, Apto 4"
                  value={form.address}
                  onChange={(event) => handleChange("address", event)}
                  onBlur={() => handleBlur("address")}
                  aria-invalid={showError("address")}
                  aria-describedby={showError("address") ? "address-error" : undefined}
                  className={inputClass(showError("address"))}
                />
                {showError("address") && (
                  <p id="address-error" role="alert" className="mt-1.5 text-xs text-terracota-dark">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="requestType" className="block text-xs font-semibold text-cafe/70">
                  Tipo de solicitud
                </label>
                <select
                  id="requestType"
                  name="requestType"
                  required
                  value={form.requestType}
                  onChange={(event) => handleChange("requestType", event)}
                  onBlur={() => handleBlur("requestType")}
                  aria-invalid={showError("requestType")}
                  aria-describedby={showError("requestType") ? "requestType-error" : undefined}
                  className={inputClass(showError("requestType"))}
                >
                  {requestTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {showError("requestType") && (
                  <p id="requestType-error" role="alert" className="mt-1.5 text-xs text-terracota-dark">
                    {errors.requestType}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="notes" className="block text-xs font-semibold text-cafe/70">
                  Notas <span className="font-normal text-cafe/75">(opcional)</span>
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  placeholder="Indicaciones de entrega o preguntas sobre el lote"
                  value={form.notes ?? ""}
                  onChange={(event) => setField("notes", event.target.value)}
                  className={`${inputClass(false)} resize-none`}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-terracota-dark px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-terracota/20 transition-transform hover:-translate-y-0.5"
            >
              <Send size={16} aria-hidden="true" />
              Enviar solicitud
            </button>
            <p className="mt-3 text-center text-[11px] text-cafe/75">
              Sin pagos en línea. Confirmamos tu pedido antes del despacho.
            </p>
          </form>
        </div>
      </div>

      {confirmation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-cafe/60 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setConfirmation(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            aria-describedby="confirmation-description"
            className="w-full max-w-lg rounded-3xl bg-crema p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-verde text-crema">
                <Check size={24} aria-hidden="true" />
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setConfirmation(null)}
                aria-label="Cerrar confirmación"
                className="grid h-9 w-9 place-items-center rounded-full border border-cafe/15 text-cafe/75 hover:bg-cafe/5"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <h3 id="confirmation-title" className="mt-5 font-serif text-2xl text-cafe">
              ¡Solicitud recibida, {confirmation.customerName}!
            </h3>
            <p id="confirmation-description" className="mt-2 text-sm leading-relaxed text-cafe/75">
              Tu número de orden es{" "}
              <strong className="font-semibold text-terracota-dark">
                {confirmation.orderNumber}
              </strong>
              . Te escribiremos al {confirmation.phone} para confirmar el lote y
              la entrega en {confirmation.city}.
            </p>

            <div className="mt-6 rounded-2xl border border-cafe/10 bg-white/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cafe/75">
                Resumen confirmado
              </p>
              <ul className="mt-3 space-y-2">
                {confirmation.lines.map((line) => (
                  <li
                    key={`${line.name}-${line.grind}-${line.weight}`}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="min-w-0 truncate text-cafe/70">
                      {line.quantity} × {line.name} · {line.weight} g · {line.grind}
                    </span>
                    <span className="shrink-0 font-semibold text-cafe">
                      {formatCOP(line.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-cafe/10 pt-3">
                <span className="text-sm text-cafe/75">Tipo de solicitud</span>
                <span className="text-sm font-semibold text-verde">
                  {confirmation.requestType}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm font-semibold text-cafe">Total</span>
                <span className="font-serif text-xl text-cafe">
                  {formatCOP(confirmation.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="mt-6 w-full rounded-xl bg-cafe px-5 py-3 text-sm font-semibold text-crema hover:bg-verde"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
