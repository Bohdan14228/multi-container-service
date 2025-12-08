# multi-container-service

🔗 **Project page:** [https://roadmap.sh/projects/multi-container-service](https://roadmap.sh/projects/multi-container-service)
1. Create Instance use Terraform https://github.com/Bohdan14228/iac-aws

2. Add IP in .gitlab-ci.yml
```bash
INSTANCE_IP: "13.38.12.7"
```

3. Add $INSTANCE_IP to Variebles CI/CD Settings

4. Optional: chage user for instance, here:
```bash
- echo "$INSTANCE_IP ansible_user=ubuntu ansible_port=22" >> ./inventory.ini
```

5. If you use no aws, you shoul change host's username in playbook

6. HTTP Requests
   1. 🟢 GET /todos (Получить все)
  ```bash
  curl -X GET "http://myapp.com/todos"
  ```

  2. ➕ POST /todos (Создать задачу)
  Создает задачу и обычно возвращает созданный объект с новым ID.
  ```bash
  curl -X POST "http://myapp.com/todos" \
       -H "Content-Type: application/json" \
       -d '{"title": "Настроить CI/CD пайплайн", "completed": false}'
  ```

  3. 🔎 GET /todos/:id (Получить по ID)
  ```bash
  curl -X GET "http://myapp.com/todos/123"
  ```
  
  4. 📝 PUT /todos/:id (Обновить статус)
  Отмечает задачу 123 как выполненную.
  ```bash
  curl -X PUT "http://myapp.com/todos/123" \
       -H "Content-Type: application/json" \
       -d '{"completed": true}'
  ```
  5. 🗑️ DELETE /todos/:id (Удалить)
  ```bash
  curl -X DELETE "http://myapp.com/todos/123"
  ```
