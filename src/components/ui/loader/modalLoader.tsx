import Spinner from "react-bootstrap/Spinner";
import "@/styles/loader.scss";

export default function ModalLoader() {
  return (
    <div className="modalLoaderContainer">
      <Spinner animation="border" role="status" className="spinner">
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
}
