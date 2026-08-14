import { useQuery } from '@tanstack/react-query';
import LoadingSpinner from '../../../../components/LoadingSpinner/LoadingSpinner';
import useAxiosCommon from '../../../../hooks/useAxiosCommon';

const DeletedMeals = () => {

    const axiosCommon = useAxiosCommon();

    const {
        data: deletedMeals = [],
        isLoading
    } = useQuery({
        queryKey: ['deletedMeals'],
        queryFn: async () => {
            const { data } = await axiosCommon.get('/deleted-meals');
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
                    Deleted Meals
                </h2>

                <p className="text-gray-500 mt-1">
                    Meals that have been deleted from the system
                </p>
            </div>

            <div className="overflow-x-auto bg-base-100 rounded-xl shadow">

                <table className="table">

                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Meal ID</th>
                            <th>Meal Name</th>
                            <th>Deleted At</th>
                        </tr>
                    </thead>

                    <tbody>

                        {deletedMeals.length === 0 ? (

                            <tr>
                                <td
                                    colSpan="4"
                                    className="text-center py-10"
                                >
                                    No deleted meals found.
                                </td>
                            </tr>

                        ) : (

                            deletedMeals.map((meal, index) => (

                                <tr key={meal.id}>

                                    <th>
                                        {index + 1}
                                    </th>

                                    <td>
                                        <span className="badge badge-neutral">
                                            {meal.meal_id}
                                        </span>
                                    </td>

                                    <td className="font-semibold">
                                        {meal.meal_title}
                                    </td>

                                    <td>
                                        {new Date(
                                            meal.deleted_at
                                        ).toLocaleString()}
                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
};

export default DeletedMeals;