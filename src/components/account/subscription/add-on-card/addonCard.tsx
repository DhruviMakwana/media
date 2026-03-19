"use client";
import React, { useState } from "react";
import {
  Card,
  ProgressBar,
  Badge,
  Col,
  Row,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";
import addOnCardStyle from "./addonCardStyle.module.scss";
import Image from "next/image";
import moment from "moment";
import CancelAddOnModal from "@/components/modal/cancelAddOn";
import { enqueueSnackbar } from "notistack";
import { cancelSubscription } from "@/services/accountService";

export default function AddOnCard({ data }: any) {
  const [showAddOnModal, setShowAddOnModal] = useState(false);
  const [selectedAddOn, setSelectedAddOn] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleCancelClickAddOn = (addon: any) => {
    setSelectedAddOn(addon);
    setShowAddOnModal(true);
  };

  const handleCloseAddOnModal = () => {
    setShowAddOnModal(false);
    setSelectedAddOn(null);
  };

  const handleConfirmCancelAddon = async () => {
    if (!selectedAddOn?.id) return;
    try {
      setLoading(true);
      const response = await cancelSubscription({ sub_id: selectedAddOn.id });

      if (response) {
        enqueueSnackbar("Add-On subscription cancelled successfully", {
          variant: "success",
        });
        setShowAddOnModal(false);
      } else {
        enqueueSnackbar("Failed to cancel subscription", { variant: "error" });
      }
    } catch (error: any) {
      enqueueSnackbar(
        error?.success === false
          ? "Add-On subscription already cancelled"
          : "Something went wrong",
        { variant: error?.success === false ? "success" : "error" }
      );
      setShowAddOnModal(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Row className="g-3 add-card-row">
        {data.map((item: any, index: number) => {
          const { plan_details, status, usage_data, invoice, deactivate_date } =
            item;

          const total = usage_data?.total_account || 0;
          const used = usage_data?.used_total_account || 0;
          const progress = total > 0 ? (used / total) * 100 : 0;

          const purchasedDate = invoice?.[0]?.created || "-";
          const expiryDate = deactivate_date
            ? moment(deactivate_date).format("DD-MM-YYYY")
            : "-";
          const isCancelled = status?.toLowerCase() !== "active";

          return (
            <Col key={item.id} xs={12} sm={6} md={4} lg={4} xl={3} xxl={3}>
              <Card className={addOnCardStyle.addOnCard}>
                <Card.Body className={addOnCardStyle.addOnCardBody}>
                  <div className={addOnCardStyle.addOnCardHeader}>
                    <h6>{`Add-On ${index + 1}`}</h6>
                    <Badge
                      className={isCancelled ? "cancelBadge" : "activeBadge"}
                    >
                      {status}
                    </Badge>
                  </div>

                  <div className={addOnCardStyle.statusBox}>
                    <p className={addOnCardStyle.statusLabel}>
                      Accounts Connected
                    </p>
                    <h6 className={addOnCardStyle.statusCounter}>
                      {String(used).padStart(2, "0")}/
                      {String(total).padStart(2, "0")}
                    </h6>
                    <ProgressBar
                      now={progress}
                      className={addOnCardStyle.statusProgress}
                    />
                  </div>

                  <div className={addOnCardStyle.dateInfo}>
                    {isCancelled && (
                      <div className={addOnCardStyle.dateInfoList}>
                        <p className={addOnCardStyle.dateLabel}>
                          Days Left
                          <OverlayTrigger
                            placement="top"
                            delay={{ show: 250, hide: 400 }}
                            overlay={
                              <Tooltip id={`tooltip-${index}`}>
                                You won’t be able to access your add-on accounts
                                after expiry.
                              </Tooltip>
                            }
                          >
                            <Image
                              src="/images/account/info-circle-gray.svg"
                              alt="info"
                              width={12}
                              height={12}
                              className="ms-1"
                            />
                          </OverlayTrigger>
                        </p>
                        <p className={addOnCardStyle.dateValue}>{expiryDate}</p>
                      </div>
                    )}
                    <div className={addOnCardStyle.dateInfoList}>
                      <p className={addOnCardStyle.dateLabel}>Purchased On</p>
                      <p className={addOnCardStyle.dateValue}>
                        {purchasedDate}
                      </p>
                    </div>
                    <div className={addOnCardStyle.dateInfoList}>
                      <p className={addOnCardStyle.dateLabel}>Expires On</p>
                      <p className={addOnCardStyle.dateValue}>{expiryDate}</p>
                    </div>
                  </div>

                  <button
                    className={addOnCardStyle.cancelBtn}
                    onClick={() => handleCancelClickAddOn(item)}
                    disabled={isCancelled}
                  >
                    Cancel Add-On
                  </button>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      {selectedAddOn && (
        <CancelAddOnModal
          data={selectedAddOn}
          nextBillingDate={selectedAddOn?.next_billing_date}
          show={showAddOnModal}
          onClose={handleCloseAddOnModal}
          onConfirm={handleConfirmCancelAddon}
        />
      )}
    </>
  );
}
