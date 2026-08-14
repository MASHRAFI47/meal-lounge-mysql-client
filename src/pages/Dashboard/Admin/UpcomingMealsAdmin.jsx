import { useQuery } from "@tanstack/react-query";
import useAxiosCommon from "../../../hooks/useAxiosCommon";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import UpcomingMealsAdminRow from "../../../components/Dashboard/TableRows/UpcomingMealsAdminRow";
import { imageUpload } from "../../../hooks/imageUpload";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import toast from "react-hot-toast";

const UpcomingMealsAdmin = () => {

    const axiosCommon = useAxiosCommon();
    const { user } = useAuth();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm();


    // ======================================================
    // ADD MEAL
    // ======================================================

    const onSubmit = async (data) => {

        try {

            const pic = data.image?.[0];

            if (!pic) {
                toast.error("Please select an image");
                return;
            }

            // Upload image
            const imageUrl = await imageUpload(pic);

            if (!imageUrl) {
                toast.error("Image upload failed");
                return;
            }

            // Prepare meal data
            const mealData = {
                title: data.title,
                category: data.category,
                image: imageUrl,
                ingredients: data.ingredients,
                description: data.description,
                price: parseFloat(data.price),
                rating: parseFloat(data.rating),
                likes: parseInt(data.likes) || 0,
                reviews: data.reviews,
                adminName: data.adminName,
                adminEmail: data.adminEmail
            };

            console.log("MEAL DATA:", mealData);

            // Insert into MySQL through backend
            const { data: result } = await axiosCommon.post(
                "/meals",
                mealData
            );

            console.log("INSERT RESULT:", result);

            if (result?.acknowledged) {

                toast.success(
                    "Upcoming Meal added successfully"
                );

                reset();

                refetch();

            } else {

                toast.error("Failed to add meal");

            }

        } catch (error) {

            console.error(
                "ADD MEAL ERROR:",
                error.response?.data || error.message
            );

            toast.error(
                error.response?.data?.message ||
                "Failed to add meal"
            );

        }
    };


    // ======================================================
    // GET ALL MEALS
    // ======================================================

    const {
        data: meals = [],
        isLoading,
        refetch
    } = useQuery({

        queryKey: ["meals"],

        queryFn: async () => {

            const { data } = await axiosCommon.get(
                "/meals"
            );

            return data;

        }

    });


    // ======================================================
    // FILTER UPCOMING MEALS
    // ======================================================

    const filteredMeals = meals.filter(
        meal => Number(meal.likes) < 10
    );


    // ======================================================
    // SORT BY LIKES
    // ======================================================

    const sortedMeals = [...filteredMeals].sort(
        (a, b) =>
            Number(b.likes) - Number(a.likes)
    );


    if (isLoading) {
        return <LoadingSpinner />;
    }


    return (
        <div className="relative top-20 md:top-0">

            <div className="overflow-x-auto">

                <table className="table">

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Likes</th>
                            <th>Review</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {sortedMeals.map(meal => (
                            <UpcomingMealsAdminRow
                                key={meal?._id}
                                meal={meal}
                                refetch={refetch}
                            />
                        ))}

                    </tbody>

                </table>


                {/* ADD MEAL BUTTON */}

                <button
                    className="btn btn-success btn-md font-bold w-full my-auto"
                    onClick={() =>
                        document
                            .getElementById("my_modal_3")
                            .showModal()
                    }
                >
                    Add Meal
                </button>


                {/* MODAL */}

                <dialog
                    id="my_modal_3"
                    className="modal"
                >

                    <div className="modal-box">

                        <form method="dialog">

                            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                                ✕
                            </button>

                        </form>


                        <div className="card shrink-0 w-full max-w-4xl shadow-2xl bg-base-100 border mx-auto">

                            <form
                                className="card-body"
                                onSubmit={handleSubmit(onSubmit)}
                            >

                                <h1 className="text-2xl font-bold">
                                    Add Meal
                                </h1>


                                {/* TITLE */}

                                <div className="form-control">

                                    <label className="label">
                                        <span className="label-text">
                                            Title*
                                        </span>
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="title"
                                        className="input input-bordered w-full"
                                        {...register("title", {
                                            required: true
                                        })}
                                    />

                                    {errors.title && (
                                        <span className="text-red-600">
                                            This field is required
                                        </span>
                                    )}

                                </div>


                                {/* CATEGORY + IMAGE */}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div className="form-control">

                                        <label className="label">
                                            <span className="label-text">
                                                Category*
                                            </span>
                                        </label>

                                        <select
                                            className="select select-bordered w-full"
                                            defaultValue="breakfast"
                                            {...register("category", {
                                                required: true
                                            })}
                                        >
                                            <option value="breakfast">
                                                breakfast
                                            </option>

                                            <option value="lunch">
                                                lunch
                                            </option>

                                            <option value="dinner">
                                                dinner
                                            </option>
                                        </select>

                                        {errors.category && (
                                            <span className="text-red-600">
                                                This field is required
                                            </span>
                                        )}

                                    </div>


                                    <div className="form-control">

                                        <label className="label">
                                            <span className="label-text">
                                                Image*
                                            </span>
                                        </label>

                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="file-input file-input-bordered w-full"
                                            {...register("image", {
                                                required: true
                                            })}
                                        />

                                        {errors.image && (
                                            <span className="text-red-600">
                                                This field is required
                                            </span>
                                        )}

                                    </div>

                                </div>


                                {/* INGREDIENTS */}

                                <div className="form-control">

                                    <label className="label">
                                        <span className="label-text">
                                            Ingredients*
                                        </span>
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="ingredients"
                                        className="input input-bordered w-full"
                                        {...register("ingredients", {
                                            required: true
                                        })}
                                    />

                                    {errors.ingredients && (
                                        <span className="text-red-600">
                                            This field is required
                                        </span>
                                    )}

                                </div>


                                {/* DESCRIPTION */}

                                <div className="form-control">

                                    <label className="label">
                                        <span className="label-text">
                                            Description*
                                        </span>
                                    </label>

                                    <textarea
                                        className="textarea textarea-bordered"
                                        placeholder="type here..."
                                        {...register("description", {
                                            required: true
                                        })}
                                    />

                                    {errors.description && (
                                        <span className="text-red-600">
                                            This field is required
                                        </span>
                                    )}

                                </div>


                                {/* PRICE + RATING */}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div className="form-control">

                                        <label className="label">
                                            <span className="label-text">
                                                Price*
                                            </span>
                                        </label>

                                        <input
                                            step="any"
                                            type="number"
                                            placeholder="price"
                                            className="input input-bordered"
                                            {...register("price", {
                                                required: true
                                            })}
                                        />

                                        {errors.price && (
                                            <span className="text-red-600">
                                                This field is required
                                            </span>
                                        )}

                                    </div>


                                    <div className="form-control">

                                        <label className="label">
                                            <span className="label-text">
                                                Rating*
                                            </span>
                                        </label>

                                        <select
                                            className="select select-bordered w-full"
                                            defaultValue="5"
                                            {...register("rating", {
                                                required: true
                                            })}
                                        >
                                            <option value="1">1</option>
                                            <option value="2">2</option>
                                            <option value="3">3</option>
                                            <option value="4">4</option>
                                            <option value="5">5</option>
                                        </select>

                                        {errors.rating && (
                                            <span className="text-red-600">
                                                This field is required
                                            </span>
                                        )}

                                    </div>

                                </div>


                                {/* LIKES + REVIEWS */}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div className="form-control">

                                        <label className="label">
                                            <span className="label-text">
                                                Likes*
                                            </span>
                                        </label>

                                        <input
                                            type="number"
                                            placeholder="likes"
                                            className="input input-bordered"
                                            min="0"
                                            max="10"
                                            defaultValue="0"
                                            {...register("likes", {
                                                required: true
                                            })}
                                        />

                                        {errors.likes && (
                                            <span className="text-red-600">
                                                This field is required
                                            </span>
                                        )}

                                    </div>


                                    <div className="form-control">

                                        <label className="label">
                                            <span className="label-text">
                                                Reviews*
                                            </span>
                                        </label>

                                        <input
                                            type="text"
                                            placeholder="reviews"
                                            className="input input-bordered"
                                            {...register("reviews", {
                                                required: true
                                            })}
                                        />

                                        {errors.reviews && (
                                            <span className="text-red-600">
                                                This field is required
                                            </span>
                                        )}

                                    </div>

                                </div>


                                {/* ADMIN INFO */}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    <div className="form-control">

                                        <label className="label">
                                            <span className="label-text">
                                                Admin Name*
                                            </span>
                                        </label>

                                        <input
                                            type="text"
                                            className="input input-bordered"
                                            defaultValue={user?.displayName}
                                            readOnly
                                            {...register("adminName", {
                                                required: true
                                            })}
                                        />

                                        {errors.adminName && (
                                            <span className="text-red-600">
                                                This field is required
                                            </span>
                                        )}

                                    </div>


                                    <div className="form-control">

                                        <label className="label">
                                            <span className="label-text">
                                                Admin Email*
                                            </span>
                                        </label>

                                        <input
                                            type="email"
                                            className="input input-bordered"
                                            defaultValue={user?.email}
                                            readOnly
                                            {...register("adminEmail", {
                                                required: true
                                            })}
                                        />

                                        {errors.adminEmail && (
                                            <span className="text-red-600">
                                                This field is required
                                            </span>
                                        )}

                                    </div>

                                </div>


                                {/* SUBMIT */}

                                <div className="form-control mt-6">

                                    <button
                                        type="submit"
                                        className="btn bg-[#CA301B] hover:bg-[#ff3535] text-white"
                                    >
                                        Add
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </dialog>

            </div>

        </div>
    );
};

export default UpcomingMealsAdmin;