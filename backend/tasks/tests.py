from rest_framework.test import APITestCase
from rest_framework import status


class TaskAPITests(APITestCase):

    def test_create_task(self):
        data = {
            "title": "Complete Phase 1",
            "description": "Write API tests",
            "status": "TODO",
            "due_date": "2026-12-20"
        }

        response = self.client.post('/api/tasks/', data)

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['title'], "Complete Phase 1")

    def test_list_tasks(self):
        response = self.client.get('/api/tasks/')

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_create_task_with_blank_title(self):
        data = {
            "title": "   ",
            "description": "Test validation",
            "due_date": "2026-12-20"
        }

        response = self.client.post('/api/tasks/', data)

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('title', response.data)