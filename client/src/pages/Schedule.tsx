import { Sidebar } from "@/components/Sidebar";
import { useCustomers } from "@/hooks/use-customers";
import { Loader2, Calendar as CalendarIcon, MapPin, CheckCircle2, Clock } from "lucide-react";
import { format, isToday, isTomorrow, differenceInDays } from "date-fns";
import { motion } from "framer-motion";

export default function Schedule() {
  const { data: customers, isLoading } = useCustomers();

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 ml-64 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        </main>
      </div>
    );
  }

  // Sort customers by next service date
  const sortedCustomers = [...(customers || [])].sort((a, b) => 
    new Date(a.nextService).getTime() - new Date(b.nextService).getTime()
  );

  const getDayLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    if (isToday(date)) return { text: "Today", color: "text-green-600 bg-green-50" };
    if (isTomorrow(date)) return { text: "Tomorrow", color: "text-blue-600 bg-blue-50" };
    const diff = differenceInDays(date, new Date());
    return { text: `In ${diff} days`, color: "text-gray-600 bg-gray-100" };
  };

  return (
    <div className="flex h-screen bg-gray-50/50">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <header className="mb-8">
            <h2 className="text-3xl font-display font-bold text-gray-900">Schedule</h2>
            <p className="text-gray-500 mt-1">Upcoming service appointments</p>
          </header>

          <div className="space-y-4">
            {sortedCustomers.map((customer, index) => {
              const label = getDayLabel(customer.nextService);
              
              return (
                <motion.div
                  key={customer.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col items-center justify-center text-gray-900">
                        <span className="text-xs font-bold uppercase text-gray-500">
                          {format(new Date(customer.nextService), 'MMM')}
                        </span>
                        <span className="text-xl font-bold leading-none">
                          {format(new Date(customer.nextService), 'd')}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {customer.name}
                        </h3>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                          <span className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {customer.address}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-gray-300" />
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            {customer.serviceFrequency}
                          </span>
                        </div>
                        <div className="mt-2 text-xs text-gray-400 font-medium bg-gray-50 inline-block px-2 py-1 rounded">
                          {customer.poolType} • {customer.poolSize}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${label.color}`}>
                        {label.text}
                      </span>
                      <div className="mt-3">
                        <button className="text-sm font-medium text-gray-500 hover:text-blue-600 flex items-center gap-2 ml-auto transition-colors">
                          <CheckCircle2 className="w-4 h-4" />
                          Mark Complete
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
