import { useState, useEffect, useRef } from "react";
import { Plus, Trash2 } from "lucide-react";
import BookingItemRow from "./BookingItemRow";
import { fetchProductLov } from "../../services/productService";
import { fetchCustomerLov } from "../../services/userService";
import { createBooking } from "../../services/bookingService";
import DialogBox from "../common/DialogBox";

const createItem = () => ({
    id: Date.now() + Math.random(),
    product_id: "",
    quantity: 1,
    unit_price: 0,
    image: "",
});

export default function BookingForm({ onSubmit, onCancel }) {
    const [dialog, setDialog] = useState({
        isOpen: false,
        title: "",
        message: "",
        type: "info",
    });

    const [customers, setCustomers] = useState([]);
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [customerSearch, setCustomerSearch] = useState("");
    const [isCustomerOpen, setIsCustomerOpen] = useState(false);

    const customerRef = useRef(null);

    const [listProducts, setListProducts] = useState([]);

    const [items, setItems] = useState([
        createItem(),
    ]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                customerRef.current &&
                !customerRef.current.contains(event.target)
            ) {
                setIsCustomerOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const response = await fetchProductLov();

                setListProducts(response.items ?? response);
            } catch (error) {
                console.error("Failed to fetch products:", error);
            }
        };

        loadProducts();
    }, []);

    useEffect(() => {
        const loadCustomers = async () => {
            try {
                const customerList = await fetchCustomerLov();

                console.log("CUSTOMER LOV:", customerList);
                setCustomers(customerList);
            } catch (error) {
                console.error("Failed to fetch customer LOV:", error);
            }
        };

        loadCustomers();
    }, []);

    const filteredCustomers = customers.filter((customer) => {
        const keyword = customerSearch.toLowerCase().trim();

        return customer.full_name
            .toLowerCase()
            .includes(keyword);
    });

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
        const product = listProducts.find(
            (product) => product.id === item.product_id
        );

        return (
            total +
            (product?.price ?? item.unit_price ?? 0) *
            Number(item.quantity || 0)
        );
    }, 0);

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {

            if (!selectedCustomer) {
                setDialog({
                    isOpen: true,
                    title: "Invalid Booking",
                    message: "Customer must be selected.",
                    type: "warning",
                });

                return;
            }

            if (items.length === 0) {
                setDialog({
                    isOpen: true,
                    title: "Invalid Booking",
                    message: "At least one booking item is required.",
                    type: "warning",
                });

                return;
            }

            const hasInvalidItem = items.some(
                (item) =>
                    !item.product_id ||
                    Number(item.quantity) <= 0
            );

            if (hasInvalidItem) {
                setDialog({
                    isOpen: true,
                    title: "Invalid Booking",
                    message:
                        "Please select a product and enter a valid quantity for every item.",
                    type: "warning",
                });

                return;
            }

            const payload = {
                customer_id: selectedCustomer.id,
                items: items.map((item) => ({
                    product_id: item.product_id,
                    qty: Number(item.quantity),
                })),
            };

            await createBooking(payload);

            setDialog({
                isOpen: true,
                title: "Booking Created",
                message: "Booking has been created successfully.",
                type: "success",
            });

            onSubmit?.(payload);
        }
        catch (error) {
            console.error("Create booking failed:", error);

            const message =
                error.response?.data?.detail ||
                "Failed to create booking.";

            setDialog({
                isOpen: true,
                title: "Create Booking Failed",
                message,
                type: "error",
            });
        }
    };
    return (
        <>
            <form onSubmit={handleSubmit} className="p-5 sm:p-6">

                {/* Customer */}
                <div className="mt-5">
                    <label className="mb-2 block text-xs font-medium text-slate-400">
                        Customer
                    </label>

                    <div className="relative" ref={customerRef}>
                        <input
                            type="text"
                            value={customerSearch}
                            onChange={(event) => {
                                setCustomerSearch(event.target.value);
                                setIsCustomerOpen(true);
                                setSelectedCustomer(null);
                            }}
                            onFocus={() => setIsCustomerOpen(true)}
                            placeholder="Enter customer name"
                            className="w-full rounded-lg border border-[#292929] bg-[#0d0d0e] px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
                        />
                        {isCustomerOpen && (
                            <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-72 overflow-y-auto rounded-xl border border-[#292929] bg-[#0d0d0e] shadow-2xl">
                                {filteredCustomers.length > 0 ? (
                                    filteredCustomers.map((customer) => (
                                        <button
                                            key={customer.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedCustomer(customer);
                                                setCustomerSearch(customer.full_name);
                                                setIsCustomerOpen(false);
                                            }}
                                            className="w-full px-3 py-3 text-left transition hover:bg-[#18181a]"
                                        >
                                            <p className="text-sm font-medium text-white">
                                                {customer.full_name}
                                            </p>
                                        </button>
                                    ))
                                ) : (
                                    <div className="px-3 py-3 text-sm text-slate-500">
                                        Customer not found
                                    </div>
                                )}
                            </div>
                        )}
                    </div>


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
                                products={listProducts}
                                onChange={handleItemChange}
                                onRemove={handleRemoveItem}
                                canRemove={items.length > 1}
                            />
                        ))}
                    </div>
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
                <DialogBox
                    isOpen={dialog.isOpen}
                    title={dialog.title}
                    message={dialog.message}
                    type={dialog.type}
                    onConfirm={() =>
                        setDialog((current) => ({
                            ...current,
                            isOpen: false,
                        }))
                    }
                />
            </form>
        </>
    );
}