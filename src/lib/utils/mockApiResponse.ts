export function mockApiResponse(data = {}, delay = 1000, isSuccess = true) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isSuccess) {
        resolve(data);
      } else {
        reject({
          status: 500,
          message: "Internal Server Error",
        });
      }
    }, delay);
  });
}
