import React from "react";
import Image from "next/image";
import Pagination from "react-bootstrap/Pagination";
import Link from "next/link";

interface PaginationProps {
  offset: number;
  limit: number;
  total: number;
  setOffset: (offset: number) => void;
}

export default function PaginationItem({
  offset,
  limit,
  total,
  setOffset,
}: PaginationProps) {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  const handlePageChange = (page: number) => {
    setOffset((page - 1) * limit);
  };
  const isPrevDisabled = currentPage === 1;
  const isNextDisabled = currentPage === totalPages;
  return (
    <>
      <div className="paginationWrapper">
        <p className="resultText">
          Showing {offset + 1} to {Math.min(offset + limit, total)} of {total}{" "}
          results
        </p>
        <Pagination className="pagination">
          <Link
            href="#"
            className={`pagination-arrow-link ${
              isPrevDisabled ? "disabled" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              if (!isPrevDisabled) handlePageChange(currentPage - 1);
            }}
          >
            <Image
              src="/images/account/platform/pagination-left-arrow.svg"
              alt="Previous"
              width={20}
              height={20}
              className="pagination-arrow-left"
            />
          </Link>
          {[...Array(totalPages)].map((_, idx) => (
            <Pagination.Item
              key={idx}
              active={currentPage === idx + 1}
              onClick={() => handlePageChange(idx + 1)}
            >
              {idx + 1}
            </Pagination.Item>
          ))}

          <Link
            href="#"
            className={`pagination-arrow-link ${
              isNextDisabled ? "disabled" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              if (!isNextDisabled) handlePageChange(currentPage + 1);
            }}
          >
            <Image
              src="/images/account/platform/pagination-right-arrow.svg"
              alt="Next"
              width={20}
              height={20}
              className="pagination-arrow-right"
            />
          </Link>
        </Pagination>
      </div>
    </>
  );
}
