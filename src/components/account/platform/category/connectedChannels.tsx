"use client";
import React, { useState } from "react";
import Image from "next/image";
import linkPlatformStyle from "../../../../styles/dbLinkedPlatform.module.scss";
import Link from "next/link";
import { Col, Container, Row } from "react-bootstrap";

export default function ConnectedChannels() {
  return (
    <div
      className={`${linkPlatformStyle.linkedPlatformsMain} ${linkPlatformStyle.collaboratorsContainer}`}
    >
      <Container fluid className="px-0">
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/whatsapp.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/linkedin.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/instagram.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/dropbox.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/messenger.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/facebook.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/facebook.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/facebook.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/facebook.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/facebook.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/facebook.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className={linkPlatformStyle.linkedPlatformsCard}>
          <div className={linkPlatformStyle.PlatformsCardFlex}>
            <div className={linkPlatformStyle.platformCardDetail}>
              <Image
                src="/images/account/avatar.png"
                alt="avatar"
                width={48}
                height={48}
                className={linkPlatformStyle.platformCardAvatar}
              />
              <div className={linkPlatformStyle.PlatformCardName}>
                <h3>
                  <div className={linkPlatformStyle.PlatformCardImg}>
                    <Image
                      src="/images/account/facebook.svg"
                      alt="whatsapp"
                      width={16}
                      height={16}
                    />
                  </div>
                  The Coninentals
                </h3>
                <p>@the-continentals-vlogs</p>
              </div>
            </div>
            <div className={linkPlatformStyle.PlatformCardData}>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Followers</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformDateMsg}>
                <span>Messages</span>
                <p>5252</p>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/refresh.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Refresh
                </Link>
              </div>
              <div className={linkPlatformStyle.PlatformBtn}>
                <Link href="#" className={linkPlatformStyle.PlatformBtnLink}>
                  <Image
                    src="/images/account/unlink.svg"
                    alt="refresh"
                    width={24}
                    height={24}
                  />
                  Unlink
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
