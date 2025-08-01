export const fetchUsers = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, name: 'John Doe', email: 'john@example.com' },
                { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
                { id: 3, name: 'Alice Johnson', email: 'alice@example.com' },
            ]);
        }, 1000);
    });
};

export const fetchPosts = async () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, title: 'First Post', content: 'This is the first post.' },
                { id: 2, title: 'Second Post', content: 'This is the second post.' },
                { id: 3, title: 'Third Post', content: 'This is the third post.' },
            ]);
        }, 1000);
    });
};