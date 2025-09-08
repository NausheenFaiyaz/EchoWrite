import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({$id,title, featuredImage }) {
  const imgSrc = featuredImage
    ? appwriteService.getFilePreview(featuredImage, 600) // resized preview
    : "/placeholder.png";

  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-gray-100 rounded-xl p-4">
        <div className="w-full justify-center mb-4">
          <img
            src={imgSrc}
            alt={title}
            loading="lazy"
            className="rounded-xl object-cover max-h-60 w-full"
          />
        </div>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
