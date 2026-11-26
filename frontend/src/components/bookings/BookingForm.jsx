import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import BookingItemRow from "./BookingItemRow";

const dummyProducts = [
    {
        id: 1,
        name: "Logitech MX Master 3S",
        sku: "LMX-001",
        price: 1250000,
        image: "/images/products/logitech-mx-master-3s.jpg",
    },
    {
        id: 2,
        name: "Keychron K8 Pro",
        sku: "KCH-002",
        price: 1850000,
        image: "/images/products/keychron-k8-pro.jpg",
    },
    {
        id: 3,
        name: "Anker 565 USB-C Hub",
        sku: "ANK-003",
        price: 1299000,
        image: "/images/products/anker-565-usb-c-hub.jpg",
    },
    {
        id: 4,
        name: "Samsung T7 Shield 1TB",
        sku: "STS-004",
        price: 1999000,
        image: "/images/products/samsung-t7-shield-1tb.jpg",
    },
    {
        id: 5,
        name: "Kingston DataTraveler 128GB",
        sku: "KDT-005",
        price: 189000,
        image: "/images/products/kingston-datatraveler-128gb.jpg",
    },
    {
        id: 6,
        name: "WD Blue SN580 1TB",
        sku: "WBS-006",
        price: 1099000,
        image: "/images/products/wd-blue-sn580-1tb.jpg",
    },
    {
        id: 7,
        name: "Corsair Vengeance 16GB DDR5",
        sku: "CVD-007",
        price: 899000,
        image: "/images/products/corsair-vengeance-16gb-ddr5.jpg",
    },
    {
        id: 8,
        name: "ASUS Prime B650M-A",
        sku: "APB-008",
        price: 2299000,
        image: "/images/products/asus-prime-b650m-a.jpg",
    },
    {
        id: 9,
        name: "AMD Ryzen 5 7600",
        sku: "R576-009",
        price: 3199000,
        image: "/images/products/amd-ryzen-5-7600.jpg",
    },
    {
        id: 10,
        name: "Intel Core i5-14400F",
        sku: "I514-010",
        price: 2499000,
        image: "/images/products/intel-core-i5-14400f.jpg",
    },
    {
        id: 11,
        name: "AOC 24G2SP 24-inch",
        sku: "AOC-011",
        price: 2399000,
        image: "/images/products/aoc-24g2sp.jpg",
    },
    {
        id: 12,
        name: "LG UltraGear 27GR75Q",
        sku: "LGR-012",
        price: 4499000,
        image: "/images/products/lg-ultragear-27gr75q.jpg",
    },
    {
        id: 13,
        name: "Dell P2422H",
        sku: "DPH-013",
        price: 3299000,
        image: "/images/products/dell-p2422h.jpg",
    },
    {
        id: 14,
        name: "Epson L3250",
        sku: "EPS-014",
        price: 2399000,
        image: "/images/products/epson-l3250.jpg",
    },
    {
        id: 15,
        name: "Canon PIXMA G3730",
        sku: "CPG-015",
        price: 2199000,
        image: "/images/products/canon-pixma-g3730.jpg",
    },
    {
        id: 16,
        name: "Brother HL-L3240CDW",
        sku: "BHL-016",
        price: 4799000,
        image: "/images/products/brother-hl-l3240cdw.jpg",
    },
    {
        id: 17,
        name: "TP-Link Archer AX23",
        sku: "TPA-017",
        price: 749000,
        image: "/images/products/tp-link-archer-ax23.jpg",
    },
    {
        id: 18,
        name: "Ubiquiti UniFi U6 Lite",
        sku: "UUL-018",
        price: 1799000,
        image: "/images/products/ubiquiti-unifi-u6-lite.jpg",
    },
    {
        id: 19,
        name: "MikroTik hAP ax2",
        sku: "MHA-019",
        price: 1699000,
        image: "/images/products/mikrotik-hap-ax2.jpg",
    },
    {
        id: 20,
        name: "APC Back-UPS 650VA",
        sku: "APC-020",
        price: 1299000,
        image: "/images/products/apc-back-ups-650va.jpg",
    },
    {
        id: 21,
        name: "Belkin Surge Protector 6-Port",
        sku: "BSP-021",
        price: 549000,
        image: "/images/products/belkin-surge-protector-6-port.jpg",
    },
    {
        id: 22,
        name: "UGREEN 100W GaN Charger",
        sku: "UGR-022",
        price: 899000,
        image: "/images/products/ugreen-100w-gan-charger.jpg",
    },
    {
        id: 23,
        name: "Baseus 100W USB-C Cable",
        sku: "BUC-023",
        price: 179000,
        image: "/images/products/baseus-100w-usb-c-cable.jpg",
    },
    {
        id: 24,
        name: "Vention HDMI 2.1 Cable 2M",
        sku: "VHD-024",
        price: 149000,
        image: "/images/products/vention-hdmi-2-1-cable-2m.jpg",
    },
    {
        id: 25,
        name: "Belkin USB-C to Lightning Cable",
        sku: "BUL-025",
        price: 299000,
        image: "/images/products/belkin-usb-c-to-lightning.jpg",
    },
    {
        id: 26,
        name: "JBL Tune 770NC",
        sku: "JBL-026",
        price: 1199000,
        image: "/images/products/jbl-tune-770nc.jpg",
    },
    {
        id: 27,
        name: "Sony WH-CH520",
        sku: "SWH-027",
        price: 699000,
        image: "/images/products/sony-wh-ch520.jpg",
    },
    {
        id: 28,
        name: "Razer BlackShark V2 X",
        sku: "RBV-028",
        price: 799000,
        image: "/images/products/razer-blackshark-v2-x.jpg",
    },
    {
        id: 29,
        name: "SteelSeries QcK Large",
        sku: "SSQ-029",
        price: 399000,
        image: "/images/products/steelseries-qck-large.jpg",
    },
    {
        id: 30,
        name: "Logitech C920 HD Pro",
        sku: "LCP-030",
        price: 1099000,
        image: "/images/products/logitech-c920-hd-pro.jpg",
    },
];

const createBookingCode = () => {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `BK-${year}${month}${day}-001`;
};

const createItem = () => ({
    id: Date.now() + Math.random(),
    product_id: "",
    quantity: 1,
    unit_price: 0,
    image: "",
});

export default function BookingForm({
    onSubmit,
    onCancel,
}) {
    const [customer, setCustomer] = useState("Budi Santoso");

    const [items, setItems] = useState([
        createItem(),
    ]);

    const [expiry, setExpiry] = useState("2026-11-25T15:00");

    const bookingCode = createBookingCode();

    const handleItemChange = (itemId, changes) => {
        setItems((currentItems) =>
            currentItems.map((item) =>
                item.id === itemId
                    ? {
                          ...item,
                          ...changes,
                      }
                    : item
            )
        );
    };

    const handleRemoveItem = (itemId) => {
        setItems((currentItems) =>
            currentItems.filter((item) => item.id !== itemId)
        );
    };

    const handleAddItem = () => {
        setItems((currentItems) => [
            ...currentItems,
            createItem(),
        ]);
    };

    const totalPayment = items.reduce((total, item) => {
        const product = dummyProducts.find(
            (product) => product.id === item.product_id
        );

        return (
            total +
            (product?.price ?? item.unit_price ?? 0) *
                Number(item.quantity || 0)
        );
    }, 0);

    const handleSubmit = (event) => {
        event.preventDefault();

        const payload = {
            customer,
            items: items.map((item) => ({
                product_id: item.product_id,
                qty: Number(item.quantity),
            })),
            expiry,
        };

        onSubmit?.(payload);
    };

    return (
        <form onSubmit={handleSubmit} className="p-5 sm:p-6">
            {/* Booking Information */}
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-400">
                        Booking Code
                    </label>

                    <input
                        type="text"
                        value={bookingCode}
                        readOnly
                        className="w-full rounded-lg border border-[#292929] bg-[#18181a] px-3 py-2.5 text-sm font-medium text-slate-400 outline-none"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-xs font-medium text-slate-400">
                        Created By
                    </label>

                    <input
                        type="text"
                        value="Admin - Khairil"
                        readOnly
                        className="w-full rounded-lg border border-[#292929] bg-[#18181a] px-3 py-2.5 text-sm text-slate-400 outline-none"
                    />
                </div>
            </div>

            {/* Customer */}
            <div className="mt-5">
                <label className="mb-2 block text-xs font-medium text-slate-400">
                    Customer
                </label>

                <input
                    type="text"
                    value={customer}
                    onChange={(event) =>
                        setCustomer(event.target.value)
                    }
                    placeholder="Enter customer name"
                    className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
                />

                <p className="mt-1.5 text-xs text-slate-600">
                    Customer information is pre-filled but can be edited.
                </p>
            </div>

            {/* Booking Items */}
            <div className="mt-7">
                <div className="flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-sm font-semibold text-white">
                            Booking Items
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                            Add one or more products to this booking.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleAddItem}
                        className="flex items-center gap-2 rounded-lg border border-[#5b4618] bg-[#d9a928] px-3 py-2 text-xs font-semibold text-black transition hover:bg-[#e5b83b]"
                    >
                        <Plus size={15} />
                        Add Item
                    </button>
                </div>

                <div className="mt-4 space-y-3">
                    {items.map((item) => (
                        <BookingItemRow
                            key={item.id}
                            item={item}
                            products={dummyProducts}
                            onChange={handleItemChange}
                            onRemove={handleRemoveItem}
                        />
                    ))}
                </div>
            </div>

            {/* Expiry */}
            <div className="mt-6 max-w-sm">
                <label className="mb-2 block text-xs font-medium text-slate-400">
                    Expiry
                </label>

                <input
                    type="datetime-local"
                    value={expiry}
                    onChange={(event) =>
                        setExpiry(event.target.value)
                    }
                    className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[#d9a928]"
                />
            </div>

            {/* Total */}
            <div className="mt-6 rounded-xl border border-[#292929] bg-[#18181a] p-4">
                <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-slate-400">
                        Total Payment
                    </span>

                    <span className="text-xl font-bold text-[#d9a928]">
                        Rp {totalPayment.toLocaleString("id-ID")}
                    </span>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#292929] pt-5 sm:flex-row sm:justify-end">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-[#292929] bg-[#111113] px-4 py-2.5 text-sm font-medium text-slate-400 transition hover:border-[#444] hover:text-white"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="rounded-lg bg-[#d9a928] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#e5b83b]"
                >
                    Create Booking
                </button>
            </div>
        </form>
    );
}