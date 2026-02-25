import { Button, type ButtonProps } from "@mui/material";

export function UiButton({ children, ...props }: ButtonProps) {
  return <Button {...props}>{children}</Button>;
}
