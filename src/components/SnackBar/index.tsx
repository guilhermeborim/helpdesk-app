import { useEffect, useState } from "react";
import { Snackbar } from "react-native-paper";

interface SnackBarProps {
  visible?: boolean;
  label: string;
  children: React.ReactNode;
  onClose: () => void;
}

export const SnackBar = ({
  visible = false,
  label,
  children,
  onClose,
}: SnackBarProps) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (visible) setOpen(true);
  }, [visible]);

  const handleClose = () => {
    onClose();
    setOpen(false);
  };

  return (
    <Snackbar
      visible={open}
      onDismiss={handleClose}
      action={{ label, onPress: handleClose }}
      duration={4000}
    >
      {children}
    </Snackbar>
  );
};
