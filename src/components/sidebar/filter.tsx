"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { getYear, getMonth } from "date-fns";
import { range } from "lodash";
import sidebarStyle from "./sidebar.module.scss";
import { Button, Fade } from "react-bootstrap";

export default function FilterSidebar({ closeFilter }: { closeFilter: any }) {
  const [dateRange, setDateRange] = useState([null, null]);
  const [startDate, endDate] = dateRange;
  const datepickerRef = useRef(null);

  const years = range(1990, getYear(new Date()) + 1, 1);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const [open, setOpen] = useState(true);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [open4, setOpen4] = useState(false);
  const [open5, setOpen5] = useState(false);
  return (
    <>
      {/* Back Button */}
      <div>
        <div className={sidebarStyle.StickyDiv}>
          <div className={sidebarStyle.SidebarBackMain}>
            <Link href="#" className="sidebarBackBtn" onClick={closeFilter}>
              <Image
                src="/images/sidebar/icons/arrow-left-2.svg"
                alt="back"
                width={12}
                height={12}
              />
              Back to Inbox
            </Link>
          </div>
        </div>
        {/* Filter Header */}
        <div className={sidebarStyle.filterHead}>
          <h5>Filter Inbox</h5>
          <Link href="#" className={sidebarStyle.clearFilter}>
            Clear Filters
          </Link>
        </div>

        {/* Date Picker */}
        <div className={sidebarStyle.filterDateHead}>
          <label>Date</label>
          <div className={sidebarStyle.filterDateToggle}>
            <div className={sidebarStyle.dateToggleInner}>
              <div className={sidebarStyle.dateToggleIcon}>
                <Image
                  src="/images/inbox/filter-red.svg"
                  alt="calendar"
                  width={24}
                  height={24}
                />
              </div>
            </div>
            {/* DatePicker */}
            <div className={sidebarStyle.datePickerWrapper}>
              <DatePicker
                ref={datepickerRef}
                selectsRange={true}
                startDate={startDate}
                endDate={endDate}
                minDate={new Date()} // Disable past dates
                onChange={(update) => {
                  setDateRange(update);
                }}
                // isClearable={true}
                placeholderText="17-06-2025 To 17-07-2025"
                shouldCloseOnSelect={false}
                renderCustomHeader={({
                  date,
                  changeYear,
                  changeMonth,
                  // decreaseMonth,
                  // increaseMonth,
                  // prevMonthButtonDisabled,
                  // nextMonthButtonDisabled,
                }) => (
                  <>
                    <div className="datepickerHeader">
                      <select
                        className="datepickerSelectMonth form-select"
                        value={months[getMonth(date)]}
                        onChange={({ target: { value } }) =>
                          changeMonth(months.indexOf(value))
                        }
                      >
                        {months.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <select
                        className="datepickerSelectYear form-select"
                        value={getYear(date)}
                        onChange={({ target: { value } }) => changeYear(+value)}
                      >
                        {years.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}
                calendarContainer={({ children }) => (
                  <div>
                    {children}
                    <div className="datepickerFooter">
                      <button
                        type="button"
                        className="datepicker-btn"
                        onClick={() => {
                          setDateRange([null, null]);
                          if (datepickerRef.current) {
                            datepickerRef.current?.setOpen(false);
                          }
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        className="datepicker-btn"
                        onClick={() => {
                          // console.log("Apply clicked", startDate, endDate);
                          if (datepickerRef.current) {
                            datepickerRef.current?.setOpen(false);
                          }
                        }}
                      >
                        OK
                      </button>
                    </div>
                  </div>
                )}
              />
            </div>
          </div>
        </div>
        <div className={sidebarStyle.filterBoxMain}>
          <div className="filter-box">
            <Link
              href="#"
              onClick={() => setOpen(!open)}
              aria-controls="example-fade-text"
              aria-expanded={open}
              className="filter-box-btn"
            >
              <div className="filter-box-group">
                <div className="filter-box-text">
                  <Image
                    src="/images/inbox/messenger.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                  />
                  <p>Messenger</p>
                </div>
                <div className="filter-box-circle">
                  <Image
                    src="/images/inbox/tick-circle.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-inactive"
                  />
                  <Image
                    src="/images/inbox/tick-circle-red.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-active"
                  />
                </div>
              </div>
            </Link>
            <Fade in={open}>
              <ul className="filter-badge-list">
                <li className="filter-badge active">All Content</li>
                <li className="filter-badge">Advt. Comments</li>
                <li className="filter-badge">Direct Messages</li>
                <li className="filter-badge">Message Replies</li>
                <li className="filter-badge">Post Comments</li>
                <li className="filter-badge">Message</li>
                <li className="filter-badge">Message</li>
              </ul>
            </Fade>
          </div>
          <div className="filter-box">
            <Link
              href="#"
              onClick={() => setOpen2(!open2)}
              aria-controls="example-fade-text"
              aria-expanded={open2}
              className="filter-box-btn"
            >
              <div className="filter-box-group">
                <div className="filter-box-text">
                  <Image
                    src="/images/inbox/facebook.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                  />
                  <p>Facebook</p>
                </div>
                <div className="filter-box-circle">
                  <Image
                    src="/images/inbox/tick-circle.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-inactive"
                  />
                  <Image
                    src="/images/inbox/tick-circle-red.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-active"
                  />
                </div>
              </div>
            </Link>
            <Fade in={open2}>
              <ul className="filter-badge-list">
                <li className="filter-badge active">All Content</li>
                <li className="filter-badge">Advt. Comments</li>
                <li className="filter-badge">Direct Messages</li>
                <li className="filter-badge">Message Replies</li>
                <li className="filter-badge">Post Comments</li>
                <li className="filter-badge">Message</li>
                <li className="filter-badge">Message</li>
              </ul>
            </Fade>
          </div>
          <div className="filter-box">
            <Link
              href="#"
              onClick={() => setOpen3(!open3)}
              aria-controls="example-fade-text"
              aria-expanded={open3}
              className="filter-box-btn"
            >
              <div className="filter-box-group">
                <div className="filter-box-text">
                  <Image
                    src="/images/inbox/instagram.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                  />
                  <p>Instagram</p>
                </div>
                <div className="filter-box-circle">
                  <Image
                    src="/images/inbox/tick-circle.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-inactive"
                  />
                  <Image
                    src="/images/inbox/tick-circle-red.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-active"
                  />
                </div>
              </div>
            </Link>
            <Fade in={open3}>
              <ul className="filter-badge-list">
                <li className="filter-badge active">All Content</li>
                <li className="filter-badge">Advt. Comments</li>
                <li className="filter-badge">Direct Messages</li>
                <li className="filter-badge">Message Replies</li>
                <li className="filter-badge">Post Comments</li>
                <li className="filter-badge">Message</li>
                <li className="filter-badge">Message</li>
              </ul>
            </Fade>
          </div>
          <div className="filter-box">
            <Link
              href="#"
              onClick={() => setOpen4(!open4)}
              aria-controls="example-fade-text"
              aria-expanded={open4}
              className="filter-box-btn"
            >
              <div className="filter-box-group">
                <div className="filter-box-text">
                  <Image
                    src="/images/inbox/google-business.svg"
                    alt="google business"
                    width={24}
                    height={24}
                  />
                  <p>Google My Business</p>
                </div>
                <div className="filter-box-circle">
                  <Image
                    src="/images/inbox/tick-circle.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-inactive"
                  />
                  <Image
                    src="/images/inbox/tick-circle-red.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-active"
                  />
                </div>
              </div>
            </Link>
            <Fade in={open4}>
              <ul className="filter-badge-list">
                <li className="filter-badge active">All Content</li>
                <li className="filter-badge">Advt. Comments</li>
                <li className="filter-badge">Direct Messages</li>
                <li className="filter-badge">Message Replies</li>
                <li className="filter-badge">Post Comments</li>
                <li className="filter-badge">Message</li>
                <li className="filter-badge">Message</li>
              </ul>
            </Fade>
          </div>
          <div className="filter-box">
            <Link
              href="#"
              onClick={() => setOpen5(!open5)}
              aria-controls="example-fade-text"
              aria-expanded={open5}
              className="filter-box-btn"
            >
              <div className="filter-box-group">
                <div className="filter-box-text">
                  <Image
                    src="/images/inbox/linkedin.svg"
                    alt="linkedin"
                    width={24}
                    height={24}
                  />
                  <p>Linkedin</p>
                </div>
                <div className="filter-box-circle">
                  <Image
                    src="/images/inbox/tick-circle.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-inactive"
                  />
                  <Image
                    src="/images/inbox/tick-circle-red.svg"
                    alt="messenger"
                    width={24}
                    height={24}
                    className="tick-active"
                  />
                </div>
              </div>
            </Link>
            <Fade in={open5}>
              <ul className="filter-badge-list">
                <li className="filter-badge active">All Content</li>
                <li className="filter-badge">Advt. Comments</li>
                <li className="filter-badge">Direct Messages</li>
                <li className="filter-badge">Message Replies</li>
                <li className="filter-badge">Post Comments</li>
                <li className="filter-badge">Message</li>
                <li className="filter-badge">Message</li>
              </ul>
            </Fade>
          </div>
        </div>
      </div>

      <div className={sidebarStyle.filterBtnMain}>
        <Button variant="primary" className="btn-theme btn-sm w-100">
          Apply Filters
          <Image
            src="/images/sidebar/arrow-right-btn.svg"
            alt="arrow"
            width={20}
            height={20}
          />
        </Button>
      </div>
    </>
  );
}
