import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';



const MembershipCard = ({ membership }) => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSubscribe = () => {
        if (!user) {
            navigate("/login");
            return;
        }

        navigate(`/checkout/${membership?.packageName}`);
    };

    return (
        <div>
            <div className="card lg:w-96 bg-base-100 shadow-xl border mt-5">
                <div className=" flex flex-col justify-evenly items-center h-96">
                    <h2 className="card-title mx-auto font-bold text-3xl">{membership?.packageName}</h2>
                    <p className={`text-center font-bold text-2xl ${membership?.packageName == "silver" ? "text-purple-600" : membership?.packageName == "gold" ? "text-green-600" : "text-red-600"}`}>${membership?.price}</p>
                    <div>
                        <p className="text-center">Unlimited Access to foods</p>
                        <p className="text-center">Access to Dashboard</p>
                        <p className="text-center">Get access to upcoming foods</p>
                    </div>
                    <div className="card-actions mx-auto">
                        <button
                            onClick={handleSubscribe}
                            className="btn bg-[#c79a3b] text-white"
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}



MembershipCard.propTypes = {
    membership: PropTypes.object,
}


export default MembershipCard