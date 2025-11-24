#!/bin/bash

BASE_URL="http://localhost:5000/api"
EMAIL="testuser_$(date +%s)@example.com"
PASSWORD="password123"
NAME="Test User"

echo "1. Registering User..."
REGISTER_RES=$(curl -s -X POST "$BASE_URL/auth/register" \
  -H "Content-Type: application/json" \
  -d "{\"name\": \"$NAME\", \"email\": \"$EMAIL\", \"password\": \"$PASSWORD\"}")
echo "Response: $REGISTER_RES"

echo "\n2. Logging in..."
LOGIN_RES=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d "{\"email\": \"$EMAIL\", \"password\": \"$PASSWORD\"}")
TOKEN=$(echo $LOGIN_RES | grep -o '"token":"[^"]*' | cut -d'"' -f4)
echo "Token: $TOKEN"

if [ -z "$TOKEN" ]; then
  echo "Login failed. Exiting."
  exit 1
fi

echo "\n3. Uploading Image..."
# Create a dummy image file
echo "fake image content" > test_image.jpg
UPLOAD_RES=$(curl -s -X POST "$BASE_URL/upload" \
  -H "Authorization: Bearer $TOKEN" \
  -F "image=@test_image.jpg")
echo "Response: $UPLOAD_RES"
IMAGE_PATH=$(echo $UPLOAD_RES | grep -o '"file":"[^"]*' | cut -d'"' -f4)
echo "Image Path: $IMAGE_PATH"

echo "\n4. Creating Project..."
PROJECT_RES=$(curl -s -X POST "$BASE_URL/projects" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"title\": \"Test Project\",
    \"description\": \"This is a test project\",
    \"longDescription\": \"This is a detailed description of the test project.\",
    \"githubUrl\": \"https://github.com/test/project\",
    \"liveUrl\": \"https://test-project.com\",
    \"category\": \"Web Development\",
    \"tags\": [\"React\", \"Node.js\"],
    \"images\": [\"$IMAGE_PATH\"]
  }")
echo "Response: $PROJECT_RES"
PROJECT_ID=$(echo $PROJECT_RES | grep -o '"_id":"[^"]*' | cut -d'"' -f4)
echo "Project ID: $PROJECT_ID"

if [ -z "$PROJECT_ID" ]; then
  echo "Project creation failed. Exiting."
  exit 1
fi

echo "\n5. Getting User Projects..."
PROJECTS_RES=$(curl -s -X GET "$BASE_URL/projects/my-projects" \
  -H "Authorization: Bearer $TOKEN")
echo "Response: $PROJECTS_RES"

echo "\n6. Updating Project..."
UPDATE_RES=$(curl -s -X PUT "$BASE_URL/projects/$PROJECT_ID" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d "{
    \"title\": \"Updated Test Project\",
    \"description\": \"Updated description\"
  }")
echo "Response: $UPDATE_RES"

echo "\n7. Deleting Project..."
DELETE_RES=$(curl -s -X DELETE "$BASE_URL/projects/$PROJECT_ID" \
  -H "Authorization: Bearer $TOKEN")
echo "Response: $DELETE_RES"

# Cleanup
rm test_image.jpg
echo "\nVerification Complete!"
