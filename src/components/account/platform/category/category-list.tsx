"use client";
import React, { useState } from "react";
import Image from "next/image";
import linkPlatformStyle from "../../../../styles/dbLinkedPlatform.module.scss";
import Link from "next/link";
import {
  Button,
  Col,
  Container,
  Dropdown,
  Pagination,
  Row,
  Tab,
  Tabs,
} from "react-bootstrap";

export default function LinkedCategoryListing() {
  return (
    <div className={linkPlatformStyle.linkedPlatformsMain}>
      <Container fluid className="px-0">
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>{" "}
        <Link href="#" className={linkPlatformStyle.categoryListCard}>
          <div className={linkPlatformStyle.leftSection}>
            <div className={linkPlatformStyle.title}>
              <div className={linkPlatformStyle.circle}></div>
              <h4> Sending</h4>
            </div>
            <div className={linkPlatformStyle.detailRowGroup}>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>Collaborators:</span>
                <div className={linkPlatformStyle.collaborators}>
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <Image
                    src="/images/account/avatar.png"
                    alt="User"
                    width={24}
                    height={24}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
              <div className={linkPlatformStyle.detailRow}>
                <span className={linkPlatformStyle.label}>
                  Connected Accounts:
                </span>
                <div className={linkPlatformStyle.accounts}>
                  <Image
                    src="/images/account/facebook.svg"
                    alt="Facebook"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/messenger.svg"
                    alt="messenger"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/dropbox.svg"
                    alt="google"
                    width={18}
                    height={18}
                  />
                  <Image
                    src="/images/account/instagram.svg"
                    alt="Instagram"
                    width={18}
                    height={18}
                  />
                  <span className={linkPlatformStyle.badge}>+3</span>
                </div>
              </div>
            </div>
          </div>

          <div className={linkPlatformStyle.rightSection}>
            <div className={linkPlatformStyle.arrow}>
              <Image
                src="/images/account/platform/card-arrow.svg"
                alt="arrow"
                width={24}
                height={24}
              />
            </div>
          </div>
        </Link>
      </Container>
    </div>
  );
}
