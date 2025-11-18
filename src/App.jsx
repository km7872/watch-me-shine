import React, { useState } from 'react';

const initialComments = [
    {
        id: 1,
        avatarUrl: "https://placehold.co/40x40/f87171/ffffff?text=A",
        author: "Anakin S",
        time: "2 days ago",
        text: "Nice"
    }
];
const recommendedVideos = [
    { id: 1, thumbnailUrl: "https://placehold.co/160x90/60a5fa/ffffff?text=Thumb1", title: "Placeholder 1", channel: "Supreme Leader", views: "500K views" },
    { id: 2, thumbnailUrl: "https://placehold.co/160x90/fbbf24/ffffff?text=Thumb2", title: "Placeholder 2", channel: "Supreme Leader", views: "1.8M views" }
];

const Header = () => {
    return (
        <header className="flex items-center justify-between px-4 py-2 border-b border-gray-200 sticky top-0 bg-white z-10">
            <div className="flex items-center space-x-2">
                <svg className="w-8 h-8 text-red-600" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
                </svg>
                <span className="text-xl font-bold tracking-tighter hidden sm:block">YouTube</span>
            </div>
            <div className="flex-1 max-w-lg">
                <input
                    type="text"
                    placeholder="Search"
                    className="w-full px-4 py-2 border border-gray-300 rounded-full bg-gray-50 focus:outline-none focus:border-blue-500"
                />
            </div>
            <div className="flex items-center">
                <img className="w-9 h-9 rounded-full" src="https://placehold.co/40x40/34d399/ffffff?text=U" alt="Your Avatar" />
            </div>
        </header>
    );
};

const RecommendedVideo = ({ thumbnailUrl, title, channel, views }) => (
    <div className="flex items-start space-x-3 cursor-pointer group">
        <div className="w-40 flex-shrink-0">
            <img className="rounded-lg aspect-video w-full" src={thumbnailUrl} alt="Video Thumbnail" />
        </div>
        <div>
            {/* Text color inherits from body, hover effect added */}
            <h4 className="font-semibold text-sm leading-tight group-hover:text-blue-600">{title}</h4>
            <p className="text-xs text-gray-500 mt-1">{channel}</p>
            <p className="text-xs text-gray-500">{views}</p>
        </div>
    </div>
);

const Comment = ({ avatarUrl, author, time, text }) => (
    <div className="mt-6 flex items-start space-x-4">
        <img className="w-10 h-10 rounded-full" src={avatarUrl} alt="Commenter Avatar" />
        <div>
            <p className="font-semibold text-sm">{author} <span className="text-gray-500 font-normal ml-2">{time}</span></p>
            <p className="mt-1">{text}</p>
        </div>
    </div>
);

const VideoPlayer = () => (
    <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
        <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/YU7KFWSn8tA?autoplay=1&mute=1&controls=0&loop=1&playlist=YU7KFWSn8tA"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen>
        </iframe>
    </div>
);

const VideoDetails = () => {
    const [isSubscribed, setIsSubscribed] = useState(false);
    const handleSubscribe = () => setIsSubscribed(!isSubscribed);
    const [likeCount, setLikeCount] = useState(15000);
    const [likeStatus, setLikeStatus] = useState('none');

    const handleLike = () => { if (likeStatus === 'liked') { setLikeStatus('none'); setLikeCount(likeCount - 1); } else { if (likeStatus === 'disliked') { } setLikeStatus('liked'); setLikeCount(likeCount + 1); } };
    const handleDislike = () => { if (likeStatus === 'disliked') { setLikeStatus('none'); } else { if (likeStatus === 'liked') { setLikeCount(likeCount - 1); } setLikeStatus('disliked'); } };

    return (
        <div className="mt-4">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Building YouTube - The Clone Wars</h1>
            <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Channel Info */}
                <div className="flex items-center space-x-4">
                    <img className="w-10 h-10 rounded-full" src="https://placehold.co/40x40/7c3aed/ffffff?text=S" alt="Channel Avatar" />
                    <div>
                        <p className="font-semibold">Supreme Leader</p>
                        <p className="text-sm text-gray-500">1.2M subscribers</p>
                    </div>
                    <button onClick={handleSubscribe} className={`font-semibold px-4 py-2 rounded-full transition-colors ${isSubscribed ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' : 'bg-black text-white hover:bg-gray-800'}`}>
                        {isSubscribed ? 'Subscribed' : 'Subscribe'}
                    </button>
                </div>

                <div className="flex items-center space-x-2">
                    <div className="flex items-center bg-gray-100 rounded-full">
                        <button onClick={handleLike} className={`flex items-center space-x-2 px-4 py-2 rounded-l-full transition-colors ${likeStatus === 'liked' ? 'bg-gray-300' : 'hover:bg-gray-200'}`}>
                            👍
                            <span>{likeCount.toLocaleString()}</span>
                        </button>
                        <div className="w-px h-6 bg-gray-300"></div> {/* Divider */}
                        <button onClick={handleDislike} className={`px-4 py-2 rounded-r-full transition-colors ${likeStatus === 'disliked' ? 'bg-gray-300' : 'hover:bg-gray-200'}`}>👎
                        </button>
                    </div>
                    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" /></svg>
                        <span>Share</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

const Description = () => (
    
    <div className="mt-4 bg-gray-100 p-4 rounded-xl">
        <p className="font-semibold">2.1M views &nbsp;&bull;&nbsp; 3 weeks ago</p>
        <p className="mt-2 text-sm text-gray-800">
            Watch me shine.
        </p>
    </div>
);

const CommentsSection = ({ comments, onAddComment }) => {
    const [newCommentText, setNewCommentText] = useState('');

    const handleKeyDown = (event) => {
        if (event.key === 'Enter' && newCommentText.trim() !== '') {
            onAddComment(newCommentText);
            setNewCommentText('');
        }
    };

    return (
        <div className="mt-8">
            <h2 className="text-xl font-bold">Comments ({comments.length})</h2>
            <div className="mt-4 flex items-start space-x-4">
                <img className="w-10 h-10 rounded-full" src="https://placehold.co/40x40/34d399/ffffff?text=U" alt="Your Avatar" />
                <input 
                    type="text" 
                    placeholder="Add a comment..." 
                    className="w-full bg-transparent border-b border-gray-300 focus:outline-none focus:border-blue-500 py-2"
                    value={newCommentText}
                    onChange={(e) => setNewCommentText(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
            </div>
            {comments.map((comment) => <Comment key={comment.id} {...comment} />)}
        </div>
    );
};

const Sidebar = ({ videos }) => (
    <aside className="lg:col-span-4">
        <h3 className="text-xl font-bold mb-4">Up next</h3>
        <div className="space-y-4">
            {videos.map((video) => <RecommendedVideo key={video.id} {...video} />)}
        </div>
    </aside>
);

export default function App() {
    const [comments, setComments] = useState(initialComments);
    const [videos, setVideos] = useState(recommendedVideos);
    const handleAddComment = (commentText) => {
        const newComment = {
            id: Date.now(),
            avatarUrl: "https://placehold.co/40x40/34d399/ffffff?text=U",
            author: "You",
            time: "just now",
            text: commentText,
        };
        setComments([newComment, ...comments]);
    };

    return (
        <div className="bg-white text-gray-900 min-h-screen font-sans">
            <Header />

            <div className="container mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <main className="lg:col-span-8">
                    <VideoPlayer />
                    <VideoDetails />
                    <Description />
                    <CommentsSection 
                        comments={comments} 
                        onAddComment={handleAddComment} 
                    />
                </main>
                <Sidebar videos={videos} />
            </div>
        </div>
    );
}