import Dashboard from "@/pages/dashboard";


export default function AppLayout() {
  return (
    <div className="flex h-screen">
      
      <Dashboard />

      
      <div className="flex-1 overflow-auto">
       
      </div>
    </div>
  );
}
