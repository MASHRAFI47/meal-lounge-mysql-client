import { useQuery } from '@tanstack/react-query';
import useAxiosCommon from '../../../hooks/useAxiosCommon';
import LoadingSpinner from '../../../components/LoadingSpinner/LoadingSpinner';

const AllServedMeals = () => {

    const axiosCommon = useAxiosCommon();

    const {
        data: servedMeals = [],
        isLoading
    } = useQuery({
        queryKey: ['served-meals'],
        queryFn: async () => {
            const { data } = await axiosCommon.get('/served-meals');
            return data;
        }
    });

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="p-5">

            <div className="mb-6">
                <h2 className="text-3xl font-bold">
                    Served Meals
                </h2>

                <p className="text-gray-500 mt-1">
                    List of all meals that have been served
                </p>
            </div>

            <div className="overflow-x-auto bg-base-100 rounded-lg shadow">

                <table className="table table-zebra">

                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Meal Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Served At</th>
                        </tr>
                    </thead>

                    <tbody>

                        {
                            servedMeals.length > 0 ? (

                                servedMeals.map((meal, index) => (

                                    <tr key={meal._id}>

                                        <th>
                                            {index + 1}
                                        </th>

                                        <td>
                                            <p className="font-semibold">
                                                {meal.mealName}
                                            </p>
                                        </td>

                                        <td>
                                            {meal.email}
                                        </td>

                                        <td>
                                            <span className="badge badge-success text-white">
                                                {meal.status}
                                            </span>
                                        </td>

                                        <td>
                                            {new Date(
                                                meal.createdAt
                                            ).toLocaleDateString()}
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center py-10"
                                    >
                                        No served meals found.
                                    </td>
                                </tr>

                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllServedMeals;