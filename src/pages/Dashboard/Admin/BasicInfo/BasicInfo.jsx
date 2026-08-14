import React from 'react'
import MealCategorySummary from './MealCategorySummary'
import CategoryRatingSummary from './CategoryRatingSummary'
import UsersReviews from './UsersReviews'
import ReviewsWithUsers from './ReviewsWithUsers'
import MealsAboveAverage from './MealsAboveAverage'
import MealAdminDetails from './MealAdminDetails'
import DeletedMeals from './DeletedMeals'
import MealsByCategory from './MealsByCategory'

const BasicInfo = () => {
    return (
        <div className='flex flex-col gap-5'>
            <MealCategorySummary />
            <CategoryRatingSummary />
            <UsersReviews />
            {/* <ReviewsWithUsers /> */}
            <MealsAboveAverage />
            <MealAdminDetails />
            <DeletedMeals />
            <MealsByCategory />
        </div>
    )
}

export default BasicInfo