import React from 'react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import {
  Box,
  Image,
  Text,
  Badge,
  Stack,
  Flex,
  Avatar,
  useColorModeValue,
  Link,
  Icon,
} from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';

dayjs.extend(relativeTime);

const Post = ({ post }) => {
  const cardBg = useColorModeValue('white', 'midnight.400');
  const borderColor = useColorModeValue('gray.100', 'whiteAlpha.100');
  const secondaryColor = useColorModeValue('gray.600', 'gray.400');

  return (
    <Box
      bg={cardBg}
      border="1px solid"
      borderColor={borderColor}
      rounded="2xl"
      overflow="hidden"
      transition="all 0.3s"
      _hover={{
        transform: 'translateY(-8px)',
        shadow: '2xl',
        borderColor: 'brand.400',
      }}
      height="full"
      display="flex"
      flexDirection="column"
    >
      <Box position="relative">
        <Image
          w="full"
          h="240px"
          fit="cover"
          src={post?.image || 'https://loremflickr.com/600/400/tech'}
          alt={post?.title}
        />
        <Badge
          position="absolute"
          top={4}
          left={4}
          colorScheme="brand"
          px={3}
          py={1}
          borderRadius="full"
          fontSize="xs"
          textTransform="none"
          fontWeight="bold"
          shadow="lg"
        >
          {post?.tag}
        </Badge>
      </Box>

      <Stack p={6} spacing={4} flex={1}>
        <Stack spacing={2}>
          <Link
            as={RouterLink}
            to={`/posts/${post?._id}`}
            fontSize="2xl"
            fontWeight="800"
            fontFamily="heading"
            lineHeight="shorter"
            _hover={{ color: 'brand.400', textDecoration: 'none' }}
          >
            {post?.title}
          </Link>
          <Text fontSize="sm" color="brand.400" fontWeight="600">
            {post?.subtitle}
          </Text>
        </Stack>

        <Text color={secondaryColor} fontSize="md" noOfLines={3}>
          {post?.content}
        </Text>

        <Box mt="auto" pt={4}>
          <Flex justify="space-between" align="center">
            <Flex align="center">
              <Avatar
                size="xs"
                name={post?.author}
                src={`https://ui-avatars.com/api/?name=${post?.author}&background=random`}
                mr={2}
              />
              <Text fontSize="xs" fontWeight="bold">
                {post?.author}
              </Text>
            </Flex>
            <Flex align="center" color="gray.500">
              <Icon as={Calendar} size={12} mr={1} />
              <Text fontSize="xs">
                {dayjs(post?.createdAt).format('MMM D, YYYY')}
              </Text>
            </Flex>
          </Flex>
        </Box>
      </Stack>
    </Box>
  );
};

export default Post;
