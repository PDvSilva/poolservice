import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useCreateCustomer, useUpdateCustomer, useDeleteCustomer } from "@/hooks/use-customers";
import type { Customer, CustomerInput } from "@shared/routes";
import { X, Save, Trash2 } from "lucide-react";

interface CustomerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: Customer;
}

const defaultFormData: CustomerInput = {
  name: "",
  address: "",
  phone: "",
  email: "",
  poolType: "Inground - Gunite",
  poolSize: "",
  serviceDay: "Monday",
  serviceFrequency: "Weekly",
  ratePerVisit: 0,
  gateCode: "",
  equipment: "",
  notes: "",
  status: "active",
  lastService: new Date().toISOString(),
  nextService: new Date().toISOString(),
};

export function CustomerDialog({ open, onOpenChange, customer }: CustomerDialogProps) {
  const [formData, setFormData] = useState<CustomerInput>(defaultFormData);
  const createMutation = useCreateCustomer();
  const updateMutation = useUpdateCustomer();
  const deleteMutation = useDeleteCustomer();

  useEffect(() => {
    if (customer) {
      setFormData(customer);
    } else {
      setFormData(defaultFormData);
    }
  }, [customer, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customer) {
      updateMutation.mutate(
        { id: customer.id, ...formData },
        { onSuccess: () => onOpenChange(false) }
      );
    } else {
      createMutation.mutate(formData, {
        onSuccess: () => {
          onOpenChange(false);
          setFormData(defaultFormData);
        },
      });
    }
  };

  const handleDelete = () => {
    if (customer && confirm("Are you sure you want to delete this customer?")) {
      deleteMutation.mutate(customer.id, {
        onSuccess: () => onOpenChange(false),
      });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending || deleteMutation.isPending;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto p-0 gap-0 border-0 rounded-2xl sm:rounded-2xl">
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6 text-white sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl font-bold font-display text-white">
                {customer ? "Edit Pool Details" : "Add New Pool"}
              </DialogTitle>
              <p className="text-cyan-100 mt-1 text-sm">Enter customer and service information</p>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="text-white/80 hover:text-white hover:bg-white/10 rounded-full p-2 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="name" className="text-gray-700 font-medium mb-1.5 block">Customer Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Koerner Family"
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="address" className="text-gray-700 font-medium mb-1.5 block">Service Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="123 Maple Dr, Austin TX"
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-gray-700 font-medium mb-1.5 block">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(555) 123-4567"
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-gray-700 font-medium mb-1.5 block">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="customer@example.com"
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11"
                  required
                />
              </div>
            </div>

            <div className="h-px bg-gray-100 my-6" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="poolType" className="text-gray-700 font-medium mb-1.5 block">Pool Type</Label>
                <Select
                  value={formData.poolType}
                  onValueChange={(val) => setFormData({ ...formData, poolType: val })}
                >
                  <SelectTrigger className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Inground - Gunite">Inground - Gunite</SelectItem>
                    <SelectItem value="Inground - Vinyl">Inground - Vinyl</SelectItem>
                    <SelectItem value="Inground - Fiberglass">Inground - Fiberglass</SelectItem>
                    <SelectItem value="Aboveground">Aboveground</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="poolSize" className="text-gray-700 font-medium mb-1.5 block">Pool Size (gallons)</Label>
                <Input
                  id="poolSize"
                  value={formData.poolSize}
                  onChange={(e) => setFormData({ ...formData, poolSize: e.target.value })}
                  placeholder="e.g. 15,000"
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11"
                  required
                />
              </div>

              <div>
                <Label htmlFor="serviceDay" className="text-gray-700 font-medium mb-1.5 block">Service Day</Label>
                <Select
                  value={formData.serviceDay}
                  onValueChange={(val) => setFormData({ ...formData, serviceDay: val })}
                >
                  <SelectTrigger className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11">
                    <SelectValue placeholder="Select day" />
                  </SelectTrigger>
                  <SelectContent>
                    {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(day => (
                      <SelectItem key={day} value={day}>{day}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="frequency" className="text-gray-700 font-medium mb-1.5 block">Frequency</Label>
                <Select
                  value={formData.serviceFrequency}
                  onValueChange={(val) => setFormData({ ...formData, serviceFrequency: val })}
                >
                  <SelectTrigger className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11">
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Weekly">Weekly</SelectItem>
                    <SelectItem value="Bi-Weekly">Bi-Weekly</SelectItem>
                    <SelectItem value="Monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="rate" className="text-gray-700 font-medium mb-1.5 block">Rate Per Visit ($)</Label>
                <Input
                  id="rate"
                  type="number"
                  value={formData.ratePerVisit}
                  onChange={(e) => setFormData({ ...formData, ratePerVisit: Number(e.target.value) })}
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11"
                  min={0}
                  required
                />
              </div>

              <div>
                <Label htmlFor="gateCode" className="text-gray-700 font-medium mb-1.5 block">Gate Code / Access</Label>
                <Input
                  id="gateCode"
                  value={formData.gateCode}
                  onChange={(e) => setFormData({ ...formData, gateCode: e.target.value })}
                  placeholder="1234# or 'Unlocked'"
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11"
                  required
                />
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <Label htmlFor="equipment" className="text-gray-700 font-medium mb-1.5 block">Equipment Details</Label>
                <Input
                  id="equipment"
                  value={formData.equipment}
                  onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                  placeholder="Pump model, filter type, heater info..."
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all h-11"
                  required
                />
              </div>

              <div>
                <Label htmlFor="notes" className="text-gray-700 font-medium mb-1.5 block">Service Notes</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Beware of dog, specific chemical preferences, etc."
                  className="bg-gray-50 border-gray-200 focus:bg-white transition-all resize-none min-h-[80px]"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="h-11 px-6 hover:bg-gray-50 border-gray-200"
            >
              Cancel
            </Button>
            
            {customer && (
              <Button
                type="button"
                variant="ghost"
                onClick={handleDelete}
                disabled={isPending}
                className="h-11 px-6 text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            )}
            
            <Button
              type="submit"
              disabled={isPending}
              className="h-11 px-8 ml-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all"
            >
              {isPending ? "Saving..." : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {customer ? "Save Changes" : "Add Customer"}
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
