from django.urls import path

from .views import (
    student_list,
    student_detail,
    student_update_delete,
)

urlpatterns = [

    path('', student_list),

    path('<int:pk>/', student_detail),

    path(
        'update-delete/<int:pk>/',
        student_update_delete
    ),

]