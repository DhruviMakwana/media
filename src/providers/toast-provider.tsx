import {
  SnackbarProvider,
  SnackbarProviderProps,
  useSnackbar,
} from "notistack";
import { Image } from "react-bootstrap";

function SnackbarCloseButton({
  snackbarKey,
}: {
  snackbarKey: string | number;
}) {
  const { closeSnackbar } = useSnackbar();

  return (
    <div
      onClick={() => closeSnackbar(snackbarKey)}
      style={{ cursor: "pointer" }}
    >
      <Image src="/images/cross-2.svg" alt="close" width={24} height={24} style={{marginRight: '10px'}}/>
    </div>
  );
}
const ToastIcons = {
  success: <Image src="/images/success.svg" alt="success" width={24} height={24} style={{marginRight: '10px'}} />,
  error: <Image src="/images/error.svg" alt="error" width={24} height={24} style={{marginRight: '10px'}}/>,
  info: <Image src="/images/info.svg" alt="info" width={24} height={24} style={{marginRight: '10px'}} />,
};
const ToastProvider = (props: SnackbarProviderProps) => {
  const { children, ...rest } = props;
  return (
    <SnackbarProvider
      action={(snackbarKey) => (
        <SnackbarCloseButton snackbarKey={snackbarKey} />
      )}
      iconVariant={{
        success: ToastIcons.success,
        error: ToastIcons.error,
        warning: ToastIcons.info,
        info: ToastIcons.info,
      }}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      {...rest}
    >
      {children}
    </SnackbarProvider>
  );
};

export default ToastProvider;
