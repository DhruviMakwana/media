import React, { useState, useEffect } from "react";
import orderSuccessStyle from "./orderSuccess.module.scss";
import { Button } from "react-bootstrap";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  checkOutPayment,
  downloadInvoice,
  getUserProfile,
} from "@/services/accountService";
import { getLocalStorage } from "@/lib/utils/localStorage";
import { STORAGE_KEYS } from "@/constants/storageKeys";
import moment from "moment";
import { ROUTES } from "@/constants/appRoutes";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slices/accountSlice";
import { enqueueSnackbar } from "notistack";

interface OrderSuccessProps {
  id: string;
  title: "success" | "failure";
}

export default function OrderSuccess({ id, title }: OrderSuccessProps) {
  const isSuccess = title === "success";
  const [invoiceUrl, setInvoiceUrl] = useState("");
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [order, setOrder] = useState<any>(null);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const dispatch = useAppDispatch();
  useEffect(() => {
    const orderDetails = getLocalStorage(STORAGE_KEYS.ORDER_DETAILS);
    if (orderDetails) {
      const parsed = JSON.parse(orderDetails);
      setOrder(parsed);

      const start = moment();
      let end = moment(start);

      if (parsed.duration_unit === "month") {
        end = start.clone().add(parsed.duration_value, "months");
      } else if (parsed.duration_unit === "year") {
        end = start.clone().add(parsed.duration_value, "years");
      } else if (parsed.duration_unit === "day") {
        end = start.clone().add(parsed.duration_value, "days");
      }

      setStartDate(start.format("DD-MM-YYYY"));
      setEndDate(end.format("DD-MM-YYYY"));
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    getUserDetail()
      .then((d) => {
        dispatch(setUser(d));
      })
      .catch((e) => console.log(e))
      .finally(() => {
        setLoading(false);
      });
  }, [dispatch]);
  const getUserDetail = async () => {
    return await getUserProfile();
  };

  const handlePrimaryClick = () => {
    if (isSuccess) {
      router.push(ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION);
    } else {
      handlePayment();
    }
  };

  const handlePayment = async () => {
    try {
      setLoading(true);
      const payload = { plan_id: order?.id };
      const response = await checkOutPayment(payload);
      if (response) {
        window.location.href = response.data;
      }
    } catch (error) {
      console.error("Payment error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSecondaryClick = () => {
    if (isSuccess) {
      if (invoiceUrl) {
        window.open(invoiceUrl, "_blank");
      } else {
        enqueueSnackbar("Invoice not found", { variant: "error" });
      }
    } else {
      router.push(ROUTES.ACCOUNT_ROUTES.SUBSCRIPTION);
    }
  };
  useEffect(() => {
    const fetchInvoiceUrl = async () => {
      if (isSuccess && id) {
        try {
          const pdfUrl = await downloadInvoice(id);
          if (pdfUrl) {
            setInvoiceUrl(pdfUrl?.invoice_pdf_url);
          }
        } catch (err) {
          console.error("Error downloading invoice:", err);
        }
      }
    };
    fetchInvoiceUrl();
  }, [isSuccess, id]);

  const discount = 0;
  const taxPercent = 0;
  const amount = parseFloat(order?.amount || 0);
  const tax = ((amount - discount) * taxPercent) / 100;
  const total = amount - discount + tax;

  return (
    <div className={orderSuccessStyle.orderSuccessMain}>
      <div className={orderSuccessStyle.orderSuccess}>
        <Image
          src={
            isSuccess
              ? "/images/no-data/payment-success.png"
              : "/images/no-data/payment-failed.png"
          }
          alt={isSuccess ? "payment success" : "payment failed"}
          width={123}
          height={88}
          className={orderSuccessStyle.orderSuccessImg}
        />
        <h3 className={orderSuccessStyle.orderSuccessTitle}>
          Payment {isSuccess ? "Successful" : "Failed"}
        </h3>

        <div className={orderSuccessStyle.orderSuccessListMain}>
          <ul className={orderSuccessStyle.orderSuccessList}>
            <li className={orderSuccessStyle.successListColor}>
              <p>Plan</p>
              <p>
                <strong>{order?.name}</strong>
              </p>
            </li>
            <li>
              <p>Duration</p>
              <p>
                <strong>
                  {order?.duration_value}{" "}
                  {order?.duration_unit === "month"
                    ? "Month"
                    : order?.duration_unit === "year"
                    ? "Year"
                    : "Day"}
                </strong>
              </p>
            </li>
            <li>
              <p>Subscription Starts On</p>
              <p>
                <strong>{startDate}</strong>
              </p>
            </li>
            <li>
              <p>Subscription Ends On</p>
              <p>
                <strong>{endDate}</strong>
              </p>
            </li>
            <li>
              <p>Plan Amount</p>
              <p>
                <strong>$ {amount.toFixed(2)}</strong>
              </p>
            </li>
            <li>
              <p>Discount</p>
              <p>
                <strong>$ {discount.toFixed(2)}</strong>
              </p>
            </li>
            <li>
              <p>Tax ({taxPercent}%)</p>
              <p>
                <strong>$ {tax.toFixed(2)}</strong>
              </p>
            </li>
          </ul>
        </div>

        <div className={orderSuccessStyle.orderSuccessTotal}>
          <ul className={orderSuccessStyle.orderTotal}>
            <li>
              <p>Total Amount</p>
              <p>$ {total.toFixed(2)}</p>
            </li>
          </ul>
        </div>

        <div className={orderSuccessStyle.SuccessBtnGroup}>
          <Button
            className={`${orderSuccessStyle.paymentBtn} btn btn-theme`}
            onClick={handlePrimaryClick}
            disabled={loading}
          >
            {isSuccess ? "Go to Subscription" : "Retry Payment"}
            <Image
              src="/images/sidebar/arrow-right-btn.svg"
              alt="arrow"
              width={18}
              height={18}
            />
          </Button>

          <Button
            className="btn btn-theme-light"
            onClick={handleSecondaryClick}
          >
            {isSuccess ? "Download Invoice" : "Go to Subscription"}
          </Button>
        </div>
      </div>
    </div>
  );
}
