import React, { useEffect, useState } from 'react';

const MealsAboveAverage = () => {
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch(`${import.meta.env.VITE_Api_Url}/meals/above-average-price`)
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch meals');
                }

                return res.json();
            })
            .then(data => {
                setMeals(data);
            })
            .catch(error => {
                console.error(error);
                setError('Failed to load meals');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center py-10">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-error">
                {error}
            </div>
        );
    }

    return (
        <div className="card bg-base-100 shadow-xl">

            <div className="card-body">

                <h2 className="card-title text-2xl mb-2">
                    Meals Above Average Price
                </h2>

                <p className="text-sm opacity-70 mb-4">
                    Shows meals whose price is higher than the average
                    price of all meals.
                </p>

                <div className="overflow-x-auto">

                    <table className="table table-zebra">

                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Meal</th>
                                <th>Category</th>
                                <th>Price</th>
                            </tr>
                        </thead>

                        <tbody>
                            {meals.map((meal, index) => (
                                <tr key={index}>

                                    <th>
                                        {index + 1}
                                    </th>

                                    <td className="font-semibold">
                                        {meal.title}
                                    </td>

                                    <td className="capitalize">
                                        {meal.category}
                                    </td>

                                    <td>
                                        <span className="badge badge-primary font-bold">
                                            {Number(meal.price).toFixed(2)}
                                        </span>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MealsAboveAverage;