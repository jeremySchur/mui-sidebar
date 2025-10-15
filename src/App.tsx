import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";

export default function App() {
  return (
    <Box
      sx={{
        display: "flex",
        height: "100vh",
        bgcolor: "#FFFFFF"
      }}
    >
      <Sidebar />
    </Box>
  )
}
