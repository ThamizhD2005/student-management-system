from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Student
from .serializers import StudentSerializer


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def student_list(request):

    if request.method == 'GET':

        students = Student.objects.all()

        serializer = StudentSerializer(students, many=True)

        return Response(serializer.data)

    if request.method == 'POST':

        serializer = StudentSerializer(data=request.data)

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(serializer.errors)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def student_detail(request, pk):

    student = Student.objects.get(id=pk)

    serializer = StudentSerializer(student)

    return Response(serializer.data)


@api_view(['PUT', 'DELETE'])
@permission_classes([IsAuthenticated])
def student_update_delete(request, pk):

    student = Student.objects.get(id=pk)

    if request.method == 'PUT':

        serializer = StudentSerializer(
            student,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(serializer.errors)

    if request.method == 'DELETE':

        student.delete()

        return Response({
            "message": "Student deleted"
        })