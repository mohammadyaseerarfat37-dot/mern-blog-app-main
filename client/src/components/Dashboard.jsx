import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts, deletePost } from '../redux/reducers/post';
import {
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  IconButton,
  Heading,
  Container,
  Image,
  Text,
  Badge,
  HStack,
  useColorModeValue,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useDisclosure,
} from '@chakra-ui/react';
import { Edit, Trash2, MoreVertical } from 'lucide-react';
import Loader from './Loader.jsx';
import EditPostForm from './EditPostForm.jsx';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { posts, loading } = useSelector((state) => state.posts);
  const [selectedPost, setSelectedPost] = React.useState(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(id));
      toast.success('Post deleted successfully');
    }
  };

  const handleEdit = (post) => {
    setSelectedPost(post);
    onOpen();
  };

  if (loading && posts.length === 0) return <Loader />;

  return (
    <Container maxW="container.xl" py={10}>
      <HStack justify="space-between" mb={8}>
        <Heading size="lg" fontFamily="heading">Management Dashboard</Heading>
        <Badge colorScheme="brand" p={2} borderRadius="md">
          {posts.length} Total Posts
        </Badge>
      </HStack>

      <Box
        bg={useColorModeValue('white', 'midnight.400')}
        shadow="xl"
        borderRadius="2xl"
        overflow="hidden"
        border="1px solid"
        borderColor={useColorModeValue('gray.100', 'whiteAlpha.100')}
      >
        <Table variant="simple">
          <Thead bg={useColorModeValue('gray.50', 'whiteAlpha.50')}>
            <Tr>
              <Th>Post</Th>
              <Th>Category</Th>
              <Th>Author</Th>
              <Th>Date</Th>
              <Th textAlign="right">Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {posts.map((post) => (
              <Tr key={post?._id} _hover={{ bg: useColorModeValue('gray.50', 'whiteAlpha.50') }} transition="0.2s">
                <Td>
                  <HStack spacing={4}>
                    <Image
                      src={post?.image || 'https://loremflickr.com/100/100'}
                      boxSize="40px"
                      borderRadius="lg"
                      objectFit="cover"
                    />
                    <Box>
                      <Text fontWeight="bold" noOfLines={1}>{post?.title}</Text>
                      <Text fontSize="xs" color="gray.500" noOfLines={1}>{post?.subtitle}</Text>
                    </Box>
                  </HStack>
                </Td>
                <Td>
                  <Badge variant="subtle" colorScheme="brand">{post?.tag}</Badge>
                </Td>
                <Td fontSize="sm">{post?.author}</Td>
                <Td fontSize="sm" color="gray.500">
                  {new Date(post?.createdAt).toLocaleDateString()}
                </Td>
                <Td textAlign="right">
                  <HStack justify="flex-end" spacing={2}>
                    <IconButton
                      aria-label="Edit post"
                      icon={<Edit size={16} />}
                      variant="ghost"
                      colorScheme="blue"
                      onClick={() => handleEdit(post)}
                    />
                    <IconButton
                      aria-label="Delete post"
                      icon={<Trash2 size={16} />}
                      variant="ghost"
                      colorScheme="red"
                      onClick={() => handleDelete(post?._id)}
                    />
                  </HStack>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </Box>

      {selectedPost && (
        <EditPostForm
          post={selectedPost}
          isOpen={isOpen}
          onClose={() => {
            onClose();
            setSelectedPost(null);
          }}
        />
      )}
    </Container>
  );
};

export default Dashboard;
