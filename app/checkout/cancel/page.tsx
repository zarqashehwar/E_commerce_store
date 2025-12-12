import { Card, CardContent } from "@/components/ui/card";
import { X } from "lucide-react";

export default function CancelPage() {
  return (
      <Card className="padding-x padding-y max-w-md mx-auto grid place-content-center shadow-lg my-10 h-[200px]">
      <CardContent>
      <h1 className="text-2xl font-semibold">Payment Canceled!</h1>
      <p>Your payment was not completed.</p>
      <div className="grid place-content-center my-4">
      <X size={40}/>
      </div>
      </CardContent>
    </Card>
  );
}
