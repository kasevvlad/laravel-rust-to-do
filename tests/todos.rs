use app::models::Todo;
use laravel::testing::prelude::*;

#[laravel::test]
async fn the_home_page_redirects_to_todos(app: Application) {
    app.get("/").await.assert_redirect_to("/todos");
}

#[laravel::test]
async fn todos_are_listed_with_open_ones_first(app: Application) -> laravel::Result<()> {
    let done = Todo::factory().completed().create().await?;
    let open = Todo::factory().create().await?;

    app.get("/todos")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Todos/Index")
        .equals("todos.0.title", open.title)
        .equals("todos.1.title", done.title);

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_created(app: Application) {
    app.post("/todos")
        .form([("title", "Buy milk")])
        .await
        .assert_redirect_to("/todos");

    app.assert_database_has("todos", json!({ "title": "Buy milk", "completed": false }))
        .await;
}

#[laravel::test]
async fn a_todo_needs_a_title(app: Application) {
    app.post("/todos")
        .form([("title", "")])
        .await
        .assert_invalid(&["title"]);

    app.assert_database_empty("todos").await;
}

#[laravel::test]
async fn a_todo_can_be_completed(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;

    app.patch(format!("/todos/{}", todo.id))
        .json(json!({ "completed": true }))
        .await
        .assert_redirect_to("/todos");

    app.assert_database_has(
        "todos",
        json!({ "id": todo.id, "title": todo.title, "completed": true }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_renamed(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;

    app.patch(format!("/todos/{}", todo.id))
        .json(json!({ "title": "Walk the dog" }))
        .await
        .assert_redirect_to("/todos");

    app.assert_database_has(
        "todos",
        json!({ "id": todo.id, "title": "Walk the dog", "completed": false }),
    )
    .await;

    Ok(())
}

#[laravel::test]
async fn a_todo_can_be_deleted(app: Application) -> laravel::Result<()> {
    let todo = Todo::factory().create().await?;

    app.delete(format!("/todos/{}", todo.id))
        .await
        .assert_redirect_to("/todos");

    app.assert_model_missing(&todo).await;

    Ok(())
}

#[laravel::test]
async fn updating_a_missing_todo_is_not_found(app: Application) {
    app.patch("/todos/999999")
        .json(json!({ "completed": true }))
        .await
        .assert_not_found();
}
