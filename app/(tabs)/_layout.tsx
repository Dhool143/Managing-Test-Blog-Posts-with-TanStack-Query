
import { Stack } from "expo-router";
import { QueryClient , QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function Rootayout() {

return (


< QueryClientProvider client={queryClient}>
  <Stack/>



</QueryClientProvider >


);



}
