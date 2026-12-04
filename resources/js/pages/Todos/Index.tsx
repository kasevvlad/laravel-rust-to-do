import { Form, Head, router } from '@inertiajs/react';

interface Todo {
    id: number;
    title: string;
    completed: boolean;
}

interface Props {
    todos: Todo[];
}

export default function Index({ todos }: Props) {
    const remaining = todos.filter((todo) => !todo.completed).length;

    const toggle = (todo: Todo) =>
        router.patch(`/todos/${todo.id}`, { completed: !todo.completed }, { preserveScroll: true });

    const destroy = (todo: Todo) => router.delete(`/todos/${todo.id}`, { preserveScroll: true });

    return (
        <>
            <Head title="Todos" />

            <div className="min-h-screen bg-zinc-50 px-4 py-16 text-zinc-900">
                <main className="mx-auto flex max-w-lg flex-col gap-6">
                    <header className="flex items-baseline justify-between">
                        <h1 className="text-2xl font-semibold">Todos</h1>
                        <span className="text-sm text-zinc-500">{remaining} left</span>
                    </header>

                    <Form action="/todos" method="post" resetOnSuccess options={{ preserveScroll: true }}>
                        {({ errors, processing }) => (
                            <div className="flex flex-col gap-1">
                                <div className="flex gap-2">
                                    <input
                                        name="title"
                                        placeholder="What needs to be done?"
                                        autoComplete="off"
                                        autoFocus
                                        className="grow rounded-md border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-zinc-900"
                                    />
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                                    >
                                        Add
                                    </button>
                                </div>
                                {errors.title && <p className="text-sm text-red-600">{errors.title}</p>}
                            </div>
                        )}
                    </Form>

                    {todos.length === 0 ? (
                        <p className="py-8 text-center text-sm text-zinc-500">Nothing to do yet.</p>
                    ) : (
                        <ul className="divide-y divide-zinc-200 rounded-md border border-zinc-200 bg-white">
                            {todos.map((todo) => (
                                <li key={todo.id} className="group flex items-center gap-3 px-4 py-3">
                                    <input
                                        type="checkbox"
                                        checked={todo.completed}
                                        onChange={() => toggle(todo)}
                                        className="size-4 accent-zinc-900"
                                    />
                                    <span className={`grow ${todo.completed ? 'text-zinc-400 line-through' : ''}`}>
                                        {todo.title}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => destroy(todo)}
                                        className="text-sm text-zinc-400 opacity-0 transition group-hover:opacity-100 hover:text-red-600"
                                    >
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </main>
            </div>
        </>
    );
}
