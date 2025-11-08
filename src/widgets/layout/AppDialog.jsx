import { Card, CardHeader, Dialog, Typography } from "@material-tailwind/react";
import React from "react";

const AppDialog = ({
  onClose,
  title = "",
  width = "content", // "sm", "md", "lg", "xl", "2xl", or "content"
  children,
}) => {
  const widthClasses = {
    sm: "sm:max-w-sm",
    md: "sm:max-w-md",
    lg: "sm:max-w-lg",
    xl: "sm:max-w-xl",
    "2xl": "sm:max-w-2xl",
    content: "",
  };

  const dialogStyle =
    width === "content"
      ? {
          width: "max-content",
          maxWidth: "90vw",
          maxHeight: "90vh",
          margin: "auto",
        }
      : {
          maxWidth: "90vw",
          maxHeight: "90vh",
          margin: "auto",
        };

  return (
    <Dialog
      open={true}
      handler={onClose}
      className={`flex w-auto items-center justify-center bg-transparent shadow-none outline-none ring-0 ${widthClasses[width]}`}
      style={dialogStyle}
    >
      <Card className="flex max-h-[90vh] w-auto max-w-[90vw] flex-col rounded-xl shadow-lg">
        {title && (
          <CardHeader
            variant="gradient"
            color="blue"
            className="w-80% grid h-20 flex-none place-items-center"
          >
            <Typography variant="h5" color="white">
              {title}
            </Typography>
          </CardHeader>
        )}
        {/* Content area scrolls but header stays visible */}
        <div className="flex-1">{children}</div>
      </Card>
    </Dialog>
  );
};

export default AppDialog;
