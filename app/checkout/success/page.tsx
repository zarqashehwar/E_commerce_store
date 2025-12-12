import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function SuccessPage() {
  return (
    <Card className="padding-x padding-y max-w-md mx-auto grid place-content-center shadow-lg my-10 h-[200px]">
      <CardContent>
      <h1 className="text-2xl font-semibold">Payment Successful!</h1>
      <p>Your order has been placed.</p>
      <div className="grid place-content-center my-4">
      <CheckCircle size={40}/>
      </div>
      </CardContent>
    </Card>
  );
}
