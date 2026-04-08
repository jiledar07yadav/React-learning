import { useState } from "react"


const Modal = () => {

    const [showModal, setShowModal] = useState(false);
    const [status, setStatus] = useState("")

    const handleConfirm = () =>{
          setStatus("Confirm");
          setShowModal(false);

    }
    const handleCancel = () =>{
          setStatus("Cancel");
          setShowModal(false);

    }
    return (
        <div>
            <button className="open-btn" onClick={() => setShowModal(true)} >Open Modal</button>
            {showModal &&
                (<div className="modal" id="modal">
                <div className="modal-content">
                    <h3>Are you sure you want to proceed?</h3>
                    <button className="btn success" onClick={handleConfirm}>Success</button>
                    <button className="btn cancel" onClick={handleCancel}>Cancel</button>
                </div>
            </div>)}
            <p>{status}</p>
        </div>
    )

}

export default Modal