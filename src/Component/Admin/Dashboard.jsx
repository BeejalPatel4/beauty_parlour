const Dashboard = () => {
    return (
        <>
            <div className="bradcrum">
                <a href="deshboard.html">Home <i className="fa fa-angle-right"></i> Deshboard</a>
            </div>
            <div className="box">
                <div className="flex-box">
                    <h5><i className="fa-regular fa-user"></i> User</h5>
                    <label>00</label>
                </div>

                <div className="flex-box">
                    <h5><i className="fa-solid fa-rectangle-list"></i> Booking</h5>
                    <label>00</label>
                </div>
                <div className="flex-box">
                    <h5><i className="fa-solid fa-note-sticky"></i> Enquiries</h5>
                    <label>00</label>
                </div>
                <div className="flex-box">
                    <h5><i className="fa-solid fa-list"></i> Total-Packages</h5>
                    <label>00</label>
                </div>
                <div className="flex-box">
                    <h5><i className="fa-solid fa-box"></i>Issues Riaised</h5>
                    <label>00</label>
                </div>
            </div>
        </>
    );
}
export default Dashboard;