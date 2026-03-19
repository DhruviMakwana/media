// components/InvoiceTable.js
import { Table, Badge } from "react-bootstrap";
import Image from "next/image";
import invoiceTableStyle from "./invoiceTable.module.scss";
import Link from "next/link";
import moment from "moment";

export default function InvoiceTable({ invoices = [] }) {
  return (
    <Table responsive className={invoiceTableStyle.invoiceTable}>
      <thead>
        <tr>
          <th>Plan</th>
          <th>Invoice Date</th>
          <th>Amount</th>
          <th>Type</th>
          <th>Payment Method</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {invoices.map((invoice, i) => (
          <tr key={i}>
            <td>{invoice?.plan_name || "-"}</td>
            <td>{moment(invoice?.paid_at).format("DD-MM-YYYY")}</td>
            <td>$ {parseFloat(invoice?.amount_paid).toFixed(2)}</td>
            <td>
              {/* {invoice.type === "recurring"
                ? "Subscription"
                : invoice.type === "add_on"
                ? "Add On"
                : "-"} */}
              {invoice.type}
            </td>

            <td>
              {invoice.payment_method_type
                ? invoice.payment_method_type.charAt(0).toUpperCase() +
                  invoice.payment_method_type.slice(1)
                : "-"}{" "}
              (‒‒‒{" "}
              {invoice.payment_method_last4
                ? invoice.payment_method_last4
                : "-"}
              )
            </td>

            <td>
              <Badge
                className="tableStatusBtn"
                bg={invoice.status === "paid" ? "success" : "danger"}
              >
                {invoice.status.charAt(0).toUpperCase() +
                  invoice.status.slice(1)}
              </Badge>
            </td>
            <td>
              {invoice.invoice_pdf_url ? (
                <Link
                  href={invoice.invoice_pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={invoiceTableStyle.invoiceDownload}
                >
                  <Image
                    src="/images/account/download-icon.svg"
                    alt="Download"
                    width={24}
                    height={24}
                  />
                </Link>
              ) : (
                "-"
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
