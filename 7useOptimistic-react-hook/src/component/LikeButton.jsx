
import { useState, useOptimistic, startTransition } from "react"

const LikeButton = ({postId, initialLikes = 0 }) => {

  const [likes, setLikes] = useState(initialLikes)

  const [optimisticLikes, addOptimisticLikes] = useOptimistic(likes, 
  (currentLikes, delta) => currentLikes + delta)

  async function sentLikesToServer(postId) {
    // simulate a fake server call and waiting for the response:-
    await new Promise((r) => setTimeout(r, 2000))
    console.log('Sent a like for the post to the server and got response from server and updated the no. of likes')
  }

  const handleLike = async () => {

    // Applying the optimistic value immediately without waiting for the server response:-
    addOptimisticLikes(1);

    // Waiting for the server response to update the no. of likes:-
    try {
      await sentLikesToServer(postId)
      setLikes((prev)=> prev + 1)

    } catch (err){
      console.log('Like faled to apply', err)
    }
  }

  return (
    // putting handleLike fn inside startTransition to use useOptimistic hook
    <button onClick={()=>startTransition(async()=>handleLike())} style={{
      height:'500px',
      width: '500px'
    }}>
      ❤️{optimisticLikes}
    </button>
  )
}

export default LikeButton





