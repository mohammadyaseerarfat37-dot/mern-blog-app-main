import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSinglePost, deletePost } from '../redux/reducers/post';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import EditPostForm from './EditPostForm.jsx';
import Loader from './Loader.jsx';
import { Flex, Box, Image, chakra, Spacer, Link, Button, Heading, Text, useDisclosure, Container } from '@chakra-ui/react';
import { EditIcon, DeleteIcon } from '@chakra-ui/icons';

const PostDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const currentPosts = useSelector(state => state.posts);
  const { currentPost, loading, error } = currentPosts;
  const { isOpen, onOpen, onClose } = useDisclosure();

  const convertRelativeTime = date => {
    return dayjs(date).format('LL');
  };

  useEffect(() => {
    dispatch(fetchSinglePost(id));
  }, [dispatch, id]);

  const removePost = () => {
    try {
      if (window.confirm(`Are you sure? You can't undo this action afterwards.`)) {
        dispatch(deletePost(currentPost?._id));
        toast.success('Blog successfully removed!');
        setTimeout(() => {
          navigate('/posts');
        }, 500);
      }
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <>
      <EditPostForm post={currentPost} isOpen={isOpen} onClose={onClose} />
      {loading ? (
        <Loader />
      ) : (
        <Container maxW="container.md" py={10}>
          {error && <Text color="red.500">{error}</Text>}
          {currentPost && (
            <Box>
              <Box py={6}>
                <Heading as="h1" size="xl">
                  {currentPost?.title}
                </Heading>
                <Heading
                  as="h2"
                  fontWeight="normal"
                  size="sm"
                  mt={2}
                  fontStyle="italic"
                  color="gray.500"
                >
                  {currentPost?.subtitle}
                </Heading>

                <Box my={6}>
                  <Flex align="center">
                    <HStack spacing={3}>
                      <Image
                        h={10}
                        w={10}
                        fit="cover"
                        rounded="full"
                        src={`https://ui-avatars.com/api/?name=${currentPost?.author}&background=random`}
                        alt="Avatar"
                      />
                      <Box>
                        <Text fontWeight="bold" fontSize="sm">
                          {currentPost?.author}
                        </Text>
                        <Text fontSize="xs" color="gray.500">
                          {convertRelativeTime(currentPost?.createdAt)}
                        </Text>
                      </Box>
                    </HStack>

                    <Spacer />

                    <HStack spacing={2}>
                      <Button colorScheme="brand" variant="ghost" onClick={onOpen}>
                        <EditIcon />
                      </Button>
                      <Button onClick={removePost} colorScheme="red" variant="ghost">
                        <DeleteIcon />
                      </Button>
                    </HStack>
                  </Flex>
                </Box>

                <figure style={{ marginBottom: '2rem' }}>
                  <Image
                    w="100%"
                    borderRadius="2xl"
                    src={currentPost?.image || 'https://loremflickr.com/1280/720'}
                    alt={currentPost?.tag}
                    shadow="2xl"
                  />
                </figure>
                <Text mt={4} fontSize="lg" lineHeight="tall">
                  {currentPost?.content}
                </Text>
              </Box>
            </Box>
          )}
        </Container>
      )}
    </>
  );
};

// Helper for HStack which I used but didn't import
import { HStack } from '@chakra-ui/react';

export default PostDetails;
