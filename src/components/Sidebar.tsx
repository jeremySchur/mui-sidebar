import { useEffect, useState } from "react";
import { Box, Drawer, IconButton, Typography } from "@mui/material";
import {
  KeyboardDoubleArrowLeftOutlined,
  KeyboardDoubleArrowRightOutlined
} from "@mui/icons-material";

const drawerWidthExpanded = 296;
const drawerWidthCollapsed = 64;

const isMobile = true;

export default function Sidebar() {
  const [expanded, setExpanded] = useState<boolean>(true);
  const [delayedExpanded, setDelayedExpanded] = useState<boolean>(expanded);

  const sideBarWidth = isMobile ?
    screen.width :
    expanded ? 
    drawerWidthExpanded :
    drawerWidthCollapsed

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (expanded) {
      setDelayedExpanded(true);
    } else {
      timeout = setTimeout(() => setDelayedExpanded(false), 250);
    }
    return () => clearTimeout(timeout);
  }, [expanded]);

  const toggleExpand = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <Drawer
      variant={isMobile ? "temporary" : "permanent"}
      anchor={isMobile ? "top" : "left"}
      open={expanded}
      onClose={toggleExpand}
      sx={{
        width: expanded ? drawerWidthExpanded : drawerWidthCollapsed,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: sideBarWidth,
          height: "100vh",
          boxSizing: "border-box",
          transition: "width 0.3s ease",
          overflowX: "hidden",
          bgcolor: "background.paper",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: delayedExpanded ? "space-between" : "center",
            width: "100%",
          }}
        >
          <Typography variant="h6" noWrap>
            Test App
          </Typography>
          <IconButton onClick={toggleExpand}>
            {expanded ? (
              <KeyboardDoubleArrowLeftOutlined />
            ) : (
              <KeyboardDoubleArrowRightOutlined />
            )}
          </IconButton>
        </Box>
      </Box>
    </Drawer>
  );
}
