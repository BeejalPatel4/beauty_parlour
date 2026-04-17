import { Outlet } from 'react-router-dom';
import '../../../assets/css/main.css'
import AFooter from '../include/AFooter';
import AHeader from '../include/AHeader';
import ASidebar from '../include/ASidebar';


const AdminMaster = () => {
    return (
        <>
            <AHeader></AHeader>
            <main>
                <ASidebar></ASidebar>
                <section className="right-side">
                    <div className="box-container">
                        <Outlet></Outlet>
                    </div>
                </section>
            </main>
            <AFooter></AFooter>
        </>
    );
}
export default AdminMaster;