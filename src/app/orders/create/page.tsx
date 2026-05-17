"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { PackagePlus, MapPin, Box, Scale, Calendar, Image as ImageIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import api from "@/lib/api";

export default function CreateOrderPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data: any) => {
    setLoading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("pickupAddress", data.pickupAddress);
      formData.append("deliveryAddress", data.deliveryAddress);
      formData.append("packageType", data.packageType);
      formData.append("weight", parseFloat(data.weight).toString());
      formData.append("estimatedDeliveryDate", new Date(data.estimatedDeliveryDate).toISOString());
      
      if (data.packageImage && data.packageImage.length > 0) {
        formData.append("packageImage", data.packageImage[0]);
      }

      await api.post("/orders", formData);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 animate-in fade-in zoom-in-95 duration-500">
        <div className="w-full max-w-2xl glass-card p-6 sm:p-10 relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <PackagePlus className="w-64 h-64" />
          </div>

          <div className="relative z-10 mb-8">
            <h1 className="text-4xl font-extrabold gradient-text tracking-tight flex items-center gap-3 pb-1">
              <PackagePlus className="w-9 h-9 text-primary" />
              Create New Order
            </h1>
            <p className="text-muted-foreground mt-2">Fill in the logistics details to schedule a new delivery.</p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm px-4 py-3 rounded-lg mb-6 relative z-10">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider ml-1">Pickup Address</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="E.g. 123 Warehouse St, NY"
                    className="w-full pl-12"
                    {...register("pickupAddress", { required: "Pickup address is required" })}
                  />
                </div>
                {errors.pickupAddress && <span className="text-red-400 text-xs ml-2">{String(errors.pickupAddress.message)}</span>}
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider ml-1">Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="E.g. 456 Customer Ave, CA"
                    className="w-full pl-12"
                    {...register("deliveryAddress", { required: "Delivery address is required" })}
                  />
                </div>
                {errors.deliveryAddress && <span className="text-red-400 text-xs ml-2">{String(errors.deliveryAddress.message)}</span>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider ml-1">Package Type</label>
                <div className="relative">
                  <Box className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Electronics, Clothing, etc."
                    className="w-full pl-12"
                    {...register("packageType", { required: "Package type is required" })}
                  />
                </div>
                {errors.packageType && <span className="text-red-400 text-xs ml-2">{String(errors.packageType.message)}</span>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider ml-1">Weight (kg)</label>
                <div className="relative">
                  <Scale className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
                  <input
                    type="number"
                    step="0.1"
                    placeholder="0.0"
                    className="w-full pl-12"
                    {...register("weight", { required: "Weight is required", min: 0.1 })}
                  />
                </div>
                {errors.weight && <span className="text-red-400 text-xs ml-2">{String(errors.weight.message)}</span>}
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider ml-1">Estimated Delivery Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
                  <input
                    type="date"
                    className="w-full pl-12"
                    {...register("estimatedDeliveryDate", { required: "ETA is required" })}
                  />
                </div>
                {errors.estimatedDeliveryDate && <span className="text-red-400 text-xs ml-2">{String(errors.estimatedDeliveryDate.message)}</span>}
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider ml-1">Package Image (Optional)</label>
                <div className="relative">
                  <ImageIcon className="absolute left-4 top-3.5 w-5 h-5 text-muted-foreground" />
                  <input
                    type="file"
                    accept="image/*"
                    className="w-full pl-12 file:mr-4 file:py-2.5 file:px-5 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 text-slate-600 transition-all cursor-pointer"
                    {...register("packageImage")}
                  />
                </div>
              </div>

            </div>

            <div className="pt-4 flex gap-4">
              <button
                type="button"
                onClick={() => router.push("/dashboard")}
                className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-3.5 px-4 rounded-2xl hover:bg-slate-50 transition-all shadow-sm hover:shadow-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary text-white font-bold py-3.5 px-4 rounded-2xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
              >
                {loading ? <span className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></span> : "Confirm Order"}
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}
