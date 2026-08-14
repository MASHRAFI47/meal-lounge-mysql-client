import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosCommon from '../../../../hooks/useAxiosCommon';
import LoadingSpinner from '../../../../components/LoadingSpinner/LoadingSpinner';

const MealsByCategory = () => {

    const axiosCommon = useAxiosCommon();

    const [category, setCategory] = useState('breakfast');

    const {
        data: meals = [],
        isLoading,
        isError,
        error
    } = useQuery({
        queryKey: ['mealsByCategory', category],

        queryFn: async () => {

            const { data } = await axiosCommon.get(
                `/meals/category/${category}`
            );

            return data;
        }
    });

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (isError) {
        return (
            <div className="alert alert-error">
                <span>
                    Error: {error?.response?.data?.message || error.message}
                </span>
            </div>
        );
    }

    return (
        <div className="card bg-base-100 shadow-xl">

            <div className="card-body">

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                    <div>
                        <h2 className="card-title text-2xl">
                            Meals By Category
                        </h2>

                        <p className="text-sm opacity-70">
                            Using the GetMealsByCategory stored procedure
                        </p>
                    </div>

                    <select
                        className="select select-bordered"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="breakfast">
                            Breakfast
                        </option>

                        <option value="lunch">
                            Lunch
                        </option>

                        <option value="dinner">
                            Dinner
                        </option>
                    </select>

                </div>

                <div className="overflow-x-auto mt-5">

                    <table className="table table-zebra">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Meal</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Rating</th>
                                <th>Likes</th>
                            </tr>
                        </thead>

                        <tbody>

                            {meals.length === 0 ? (

                                <tr>
                                    <td
                                        colSpan="6"
                                        className="text-center py-8"
                                    >
                                        No meals found in this category.
                                    </td>
                                </tr>

                            ) : (

                                meals.map((meal, index) => (

                                    <tr key={meal._id}>

                                        <th>
                                            {index + 1}
                                        </th>

                                        <td className="font-semibold">
                                            {meal.title}
                                        </td>

                                        <td>
                                            <span className="badge badge-info">
                                                {meal.category}
                                            </span>
                                        </td>

                                        <td className="font-semibold">
                                            ${Number(meal.price).toFixed(2)}
                                        </td>

                                        <td>
                                            <span className="badge badge-warning font-bold">
                                                ⭐ {Number(meal.rating).toFixed(1)}
                                            </span>
                                        </td>

                                        <td>
                                            {meal.likes}
                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
};

export default MealsByCategory;