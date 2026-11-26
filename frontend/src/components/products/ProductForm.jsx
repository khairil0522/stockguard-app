import { useState } from "react";
import { X } from "lucide-react";
import { formatPrice } from "../../utils/formatters";
import { Upload } from "lucide-react";

const existingProducts = [
	{
		id: 1,
		name: "Logitech MX Master 3S",
		sku: "LOG-MX3S-BLK",
		category: "Accessories",
		stock: 42,
		status: "Active",
	},
	{
		id: 2,
		name: "Keychron K8 Pro",
		sku: "KEY-K8P-RGB",
		category: "Accessories",
		stock: 27,
		status: "Active",
	},
	{
		id: 3,
		name: "Anker 565 USB-C Hub",
		sku: "ANK-565-HUB",
		category: "Accessories",
		stock: 18,
		status: "Active",
	},
	{
		id: 4,
		name: "Samsung T7 Shield 1TB",
		sku: "SAM-T7S-1TB",
		category: "Storage",
		stock: 31,
		status: "Active",
	},
	{
		id: 5,
		name: "Kingston DataTraveler 128GB",
		sku: "KIN-DT-128G",
		category: "Storage",
		stock: 76,
		status: "Active",
	},
	{
		id: 6,
		name: "WD Blue SN580 1TB",
		sku: "WDB-SN580-1T",
		category: "Storage",
		stock: 14,
		status: "Active",
	},
	{
		id: 7,
		name: "Corsair Vengeance 16GB DDR5",
		sku: "COR-VEN-16D5",
		category: "Components",
		stock: 23,
		status: "Active",
	},
	{
		id: 8,
		name: "ASUS Prime B650M-A",
		sku: "ASU-B650M-A",
		category: "Components",
		stock: 9,
		status: "Active",
	},
	{
		id: 9,
		name: "AMD Ryzen 5 7600",
		sku: "AMD-R5-7600",
		category: "Processors",
		stock: 12,
		status: "Active",
	},
	{
		id: 10,
		name: "Intel Core i5-14400F",
		sku: "INT-I5-144F",
		category: "Processors",
		stock: 8,
		status: "Active",
	},
	{
		id: 11,
		name: "AOC 24G2SP 24-inch",
		sku: "AOC-24G2SP",
		category: "Monitors",
		stock: 16,
		status: "Active",
	},
	{
		id: 12,
		name: "LG UltraGear 27GR75Q",
		sku: "LG-27GR75Q",
		category: "Monitors",
		stock: 7,
		status: "Active",
	},
	{
		id: 13,
		name: "Dell P2422H",
		sku: "DEL-P2422H",
		category: "Monitors",
		stock: 11,
		status: "Active",
	},
	{
		id: 14,
		name: "Epson L3250",
		sku: "EPS-L3250",
		category: "Printers",
		stock: 5,
		status: "Active",
	},
	{
		id: 15,
		name: "Canon PIXMA G3730",
		sku: "CAN-G3730",
		category: "Printers",
		stock: 4,
		status: "Active",
	},
	{
		id: 16,
		name: "Brother HL-L3240CDW",
		sku: "BRO-L3240CD",
		category: "Printers",
		stock: 0,
		status: "Inactive",
	},
	{
		id: 17,
		name: "TP-Link Archer AX23",
		sku: "TPL-AX23-AX",
		category: "Networking",
		stock: 19,
		status: "Active",
	},
	{
		id: 18,
		name: "Ubiquiti UniFi U6 Lite",
		sku: "UBQ-U6-LITE",
		category: "Networking",
		stock: 6,
		status: "Active",
	},
	{
		id: 19,
		name: "MikroTik hAP ax2",
		sku: "MIK-HAP-AX2",
		category: "Networking",
		stock: 13,
		status: "Active",
	},
	{
		id: 20,
		name: "APC Back-UPS 650VA",
		sku: "APC-BK650-AS",
		category: "Power",
		stock: 10,
		status: "Active",
	},
	{
		id: 21,
		name: "Belkin Surge Protector 6-Port",
		sku: "BEL-SP6-001",
		category: "Power",
		stock: 28,
		status: "Active",
	},
	{
		id: 22,
		name: "UGREEN 100W GaN Charger",
		sku: "UGR-GAN100W",
		category: "Power",
		stock: 35,
		status: "Active",
	},
	{
		id: 23,
		name: "Baseus 100W USB-C Cable",
		sku: "BAS-CBL100W",
		category: "Cables",
		stock: 64,
		status: "Active",
	},
	{
		id: 24,
		name: "Vention HDMI 2.1 Cable 2M",
		sku: "VEN-HDMI21-2M",
		category: "Cables",
		stock: 47,
		status: "Active",
	},
	{
		id: 25,
		name: "Belkin USB-C to Lightning Cable",
		sku: "BEL-USBC-LTG",
		category: "Cables",
		stock: 21,
		status: "Active",
	},
	{
		id: 26,
		name: "JBL Tune 770NC",
		sku: "JBL-T770NC-BLK",
		category: "Audio",
		stock: 17,
		status: "Active",
	},
	{
		id: 27,
		name: "Sony WH-CH520",
		sku: "SNY-WHCH520",
		category: "Audio",
		stock: 25,
		status: "Active",
	},
	{
		id: 28,
		name: "Razer BlackShark V2 X",
		sku: "RAZ-BSV2X-BLK",
		category: "Gaming",
		stock: 9,
		status: "Active",
	},
	{
		id: 29,
		name: "SteelSeries QcK Large",
		sku: "STL-QCK-LRG",
		category: "Gaming",
		stock: 32,
		status: "Active",
	},
	{
		id: 30,
		name: "Logitech C920 HD Pro",
		sku: "LOG-C920-PRO",
		category: "Webcams",
		stock: 0,
		status: "Inactive",
	},
];

const ProductForm = ({ product = null, onClose }) => {
	const [skuSuggestions, setSkuSuggestions] = useState([]);

	const [form, setForm] = useState({
		name: product.name,
		sku: product.sku,
		description: product.description,
		category: product.category,
		price: product.price,
		photo: product.photo,
	});

	const handleSkuChange = (event) => {
		const value = event.target.value;

		setForm((prev) => ({
			...prev,
			sku: value,
		}));

		if (!value.trim()) {
			setSkuSuggestions([]);
			return;
		}

		const suggestions = existingProducts.filter((product) =>
			product.sku.toLowerCase().includes(value.toLowerCase())
		);

		setSkuSuggestions(suggestions);
	};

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

	const handleSubmit = (event) => {
		event.preventDefault();

		console.log("Product form:", form);
	};

	return (
		<div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
			<div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#292929] bg-[#0d0d0e] shadow-2xl">

				{/* Modal Header */}
				<div className="flex items-center justify-between border-b border-[#292929] px-5 py-4 sm:px-6">
					<div>
						<h2 className="text-lg font-semibold text-white">
							Add Product
						</h2>

						<p className="mt-1 text-xs text-slate-500">
							Add a new product to StockGuard.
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
							<div className="relative">
								<label className="mb-2 block text-sm font-medium text-slate-300">
									SKU
								</label>

								<input
									type="text"
									name="sku"
									value={form.sku}
									onChange={handleSkuChange}
									placeholder="PRD-001"
									autoComplete="off"
									className="h-11 w-full rounded-lg border border-[#292929] bg-[#111113] px-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#d9a928]"
								/>

								{skuSuggestions.length > 0 && (
									<div className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-lg border border-[#292929] bg-[#151516] shadow-xl">
										{skuSuggestions.map((product) => (
											<button
												key={product.sku}
												type="button"
												onClick={() => {
													setForm((prev) => ({
														...prev,
														sku: product.sku,
													}));

													setSkuSuggestions([]);
												}}
												className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-white/5"
											>
												<span className="text-sm font-medium text-white">
													{product.sku}
												</span>

												<span className="ml-4 truncate text-xs text-slate-500">
													{product.name}
												</span>
											</button>
										))}
									</div>
								)}
							</div>

							{/* Category */}
							<div>
								<label className="mb-2 block text-sm font-medium text-slate-300">
									Category
								</label>

								<select
									name="category"
									value={form.category}
									onChange={handleChange}
									className="h-11 w-full rounded-lg border border-[#292929] bg-[#111113] px-3 text-sm text-white outline-none transition focus:border-[#d9a928]"
								>
									<option value="">Select category</option>
									<option value="electronics">Electronics</option>
									<option value="accessories">Accessories</option>
									<option value="office">Office Equipment</option>
								</select>
							</div>

							{/* Price */}
							<div>
								<label className="mb-2 block text-sm font-medium text-slate-300">
									Price
								</label>

								<input
									type="text"
									inputMode="numeric"
									name="price"
									value={formatPrice(form.price)}
									onChange={(event) => {
										const rawValue = event.target.value.replace(/\D/g, "");

										setForm((prev) => ({
											...prev,
											price: rawValue,
										}));
									}}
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
							Save Product
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default ProductForm;