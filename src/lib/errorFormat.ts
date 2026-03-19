import { IErrorFormat } from "@/types/api.types";

export function getFieldErrors(response: any) : IErrorFormat {
  if(response?.data){
    response = response?.data;
  }
  if(Array.isArray(response) && response?.length > 0){
    response = response[0];
  }
  const errorObj: IErrorFormat = {
    type: undefined,
    message: undefined,
  };

  if (response) {
    const key = Object.keys(response)[0];
    const value = response[key];

    errorObj.type = key;
    errorObj.message = formatErrorMessage(key, getErrorMessage(value));
  }
  else{
    errorObj.message = "Something went wrong"
  }

  return errorObj;
}

function getErrorMessage(value: any): string {
  let message = "Something went wrong"
  if (Array.isArray(value)) {
    message = value?.[0] || "";
  } else if (typeof value === "string") {
    message = value;
  }
  return message;
}

function formatErrorMessage(type: string | undefined, message: string | undefined): string | undefined {
  if(type == "non_field_errors") return message;

  if(message == "This field is required") return `${type} is required`;

  return message;
}
