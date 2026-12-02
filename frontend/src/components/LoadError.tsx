import { CloudOff, RefreshCcw } from "lucide-react";
import { Button } from "./ui/button";

export function LoadError({ message }: { message: string }) {
  return <div role="alert" className="my-6 flex flex-col items-start gap-4 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center sm:justify-between">
    <p className="flex items-start gap-3 text-sm text-red-800"><CloudOff aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />{message}</p>
    <Button variant="dark" onClick={() => window.location.reload()}><RefreshCcw className="h-4 w-4" />Tentar novamente</Button>
  </div>;
}
