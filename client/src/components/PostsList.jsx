import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Post from './Post.jsx';
import { fetchPosts } from '../redux/reducers/post';
import Loader from './Loader.jsx';
import {
  Box,
  SimpleGrid,
  Container,
  Heading,
  Text,
  VStack,
  useColorModeValue,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from '@chakra-ui/react';

const PostsList = () => {
  const { posts, loading, error } = useSelector((state) => state.posts);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading && posts.length === 0) return <Loader />;

  return (
    <Container maxW="container.xl" py={20}>
      <VStack spacing={4} align="flex-start" mb={12}>
        <Heading size="2xl" fontFamily="heading" fontWeight="800">
          Latest Stories
        </Heading>
        <Text color={useColorModeValue('gray.600', 'gray.400')} fontSize="lg">
          Dive into the world of technology, creativity, and digital innovation.
        </Text>
      </VStack>

      {error && (
        <Alert status="error" borderRadius="xl" mb={10}>
          <AlertIcon />
          <AlertTitle mr={2}>Failed to load posts!</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {posts?.length > 0 ? (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={10}>
          {posts.map((post) => (
            <Post key={post?._id} post={post} />
          ))}
        </SimpleGrid>
      ) : (
        !loading && (
          <Box textAlign="center" py={20} bg={useColorModeValue('gray.50', 'whiteAlpha.50')} borderRadius="3xl">
            <Text fontSize="xl" fontWeight="bold">No stories found yet.</Text>
            <Text color="gray.500">Be the first to share your thoughts!</Text>
          </Box>
        )
      )}
    </Container>
  );
};

export default PostsList;
