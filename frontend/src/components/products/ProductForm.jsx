import { useState } from "react";
import { X, Upload } from "lucide-react";
import { formatNumber } from "../../utils/formatters";
import { createProduct, updateProduct } from "../../services/productService";
import DialogBox from "../common/DialogBox";

const ProductForm = ({ product = null, onClose, onSuccess }) => {
	const [form, setForm] = useState({
		name: product?.name ?? "",
		sku: product?.sku ?? "",
		description: product?.description ?? "",
		unit_price: product?.unit_price ?? "",
		min_stock: product?.min_stock ?? "",
		photo: product?.photo ?? null,
	});

	const [dialog, setDialog] = useState({
		isOpen: false,
		title: "",
		message: "",
		type: "info",
	});

	const handleChange = (event) => {
		const { name, value } = event.target;

		setForm((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handlePhotoChange = (event) => {
		const file = event.target.files[0];

		setForm((prev) => ({
			...prev,
			photo: file || null,
		}));
	};

	const handleSubmit = async (event) => {
		event.preventDefault();

		if (!form.name.trim()) {
			setDialog({
				isOpen: true,
				title: "Product Name Required",
				message: "Product name wajib diisi.",
				type: "error",
			});
			return;
		}

		if (!form.sku.trim()) {
			setDialog({
				isOpen: true,
				title: "SKU Required",
				message: "SKU wajib diisi.",
				type: "error",
			});
			return;
		}

		if (Number(form.unit_price) <= 0) {
			setDialog({
				isOpen: true,
				title: "Invalid Unit Price",
				message: "Unit price harus lebih besar dari 0.",
				type: "error",
			});
			return;
		}

		if (Number(form.min_stock) <= 0) {
			setDialog({
				isOpen: true,
				title: "Invalid Minimum Stock",
				message: "Minimum stock harus lebih besar dari 0.",
				type: "error",
			});
			return;
		}

		try {
			const productData = {
				name: form.name.trim(),
				description: form.description.trim() || null,
				unit_price: Number(form.unit_price),
				min_stock: Number(form.min_stock),
			};

			if (product) {
				await updateProduct(product.id, productData);
			} else {
				await createProduct({
					...productData,
					sku: form.sku.trim(),
				});
			}

			onSuccess?.();
			onClose();
		} catch (error) {
			if (error.response?.status === 409) {
				setDialog({
					isOpen: true,
					title: "SKU Already Exists",
					message: error.response.data.detail,
					type: "error",
				});
				return;
			}

			console.error("Failed to save product:", error);
		}
	};

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
			<div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#292929] bg-[#0d0d0e] shadow-2xl">

				{/* Modal Header */}
				<div className="flex items-center justify-between border-b border-[#292929] px-5 py-4 sm:px-6">
					<div>
						<h2 className="text-lg font-semibold text-white">
							{product ? "Edit Product" : "Add Product"}
						</h2>

						<p className="mt-1 text-xs text-slate-500">
							{product
								? "Update product information."
								: "Add a new product to StockGuard."}
						</p>
					</div>

					<button
						type="button"
						onClick={onClose}
						className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
					>
						<X size={20} />
					</button>
				</div>

				{/* Form */}
				<form onSubmit={handleSubmit}>
					<div className="max-h-[70vh] overflow-y-auto p-5 sm:p-6">
						<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

							{/* Product Name */}
							<div className="sm:col-span-2">
								<label className="mb-2 block text-sm font-medium text-slate-300">
									Product Name
								</label>

								<input
									type="text"
									name="name"
									value={form.name}
									onChange={handleChange}
									placeholder="Enter product name"
									className="h-11 w-full rounded-lg border border-[#292929] bg-[#111113] px-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
								/>
							</div>

							{/* SKU */}
							<div>
								<label className="mb-2 block text-sm font-medium text-slate-300">
									SKU
								</label>

								<input
									type="text"
									name="sku"
									value={form.sku}
									onChange={handleChange}
									placeholder="PRD-001"
									autoComplete="off"
									className={`h-11 w-full rounded-lg border border-[#292929] bg-[#111113] px-3 text-sm outline-none transition ${product
										? "cursor-not-allowed text-slate-500"
										: "text-white focus:border-[#d9a928]"
										}`}
								/>
							</div>

							{/* Unit Price */}
							<div>
								<label className="mb-2 block text-sm font-medium text-slate-300">
									Unit Price
								</label>

								<input
									type="text"
									inputMode="numeric"
									name="unit_price"
									value={formatNumber(form.unit_price)}
									onChange={(event) => {
										const rawValue =
											event.target.value.replace(/\D/g, "");

										setForm((prev) => ({
											...prev,
											unit_price: rawValue,
										}));
									}}
									placeholder="0"
									className="h-11 w-full rounded-lg border border-[#292929] bg-[#111113] px-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
								/>
							</div>

							{/* Minimum Stock */}
							<div>
								<label className="mb-2 block text-sm font-medium text-slate-300">
									Minimum Stock
								</label>

								<input
									type="number"
									name="min_stock"
									value={form.min_stock}
									onChange={handleChange}
									min="0"
									placeholder="0"
									className="h-11 w-full rounded-lg border border-[#292929] bg-[#111113] px-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
								/>
							</div>

							{/* Description */}
							<div className="sm:col-span-2">
								<label className="mb-2 block text-sm font-medium text-slate-300">
									Description
								</label>

								<textarea
									name="description"
									value={form.description}
									onChange={handleChange}
									placeholder="Enter product description"
									rows={4}
									className="w-full resize-none rounded-lg border border-[#292929] bg-[#111113] px-3 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
								/>
							</div>

							{/* Photo */}
							<div className="sm:col-span-2">
								<label className="mb-2 block text-sm font-medium text-slate-300">
									Product Photo
								</label>

								<label
									htmlFor="product-photo"
									className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#3a3a3a] bg-[#111113] px-6 py-8 text-center transition hover:border-[#d9a928]/60 hover:bg-white/[0.02]"
								>
									<div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#d9a928]/10">
										<Upload className="h-5 w-5 text-[#d9a928]" />
									</div>

									<p className="text-sm font-medium text-white">
										Upload product photo
									</p>

									<p className="mt-1 text-xs text-slate-500">
										PNG, JPG or WEBP up to 5MB
									</p>

									<input
										id="product-photo"
										type="file"
										accept="image/png,image/jpeg,image/webp"
										onChange={handlePhotoChange}
										className="hidden"
									/>
								</label>

								{form.photo && (
									<p className="mt-2 text-xs text-slate-400">
										Selected:{" "}
										<span className="text-slate-300">
											{form.photo.name}
										</span>
									</p>
								)}
							</div>

						</div>
					</div>

					{/* Footer */}
					<div className="flex flex-col-reverse gap-3 border-t border-[#292929] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
						<button
							type="button"
							onClick={onClose}
							className="rounded-lg border border-[#292929] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
						>
							Cancel
						</button>

						<button
							type="submit"
							className="rounded-lg bg-[#d9a928] px-5 py-2.5 text-sm font-semibold text-black transition hover:brightness-110"
						>
							{product ? "Update Product" : "Save Product"}
						</button>
					</div>
				</form>
				<DialogBox
					isOpen={dialog.isOpen}
					title={dialog.title}
					message={dialog.message}
					type={dialog.type}
					onConfirm={() =>
						setDialog((prev) => ({
							...prev,
							isOpen: false,
						}))
					}
				/>
			</div>
		</div>
	);
};

export default ProductForm;