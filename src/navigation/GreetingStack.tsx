import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import CommentsListScreen from '../screens/CommentsListScreen';
import CommentDetailScreen from '../screens/CommentDetailScreen';
import {COLORS, FONT_SIZE} from '../theme';
import {Comment} from '../types';

export type GreetingStackParamList = {
  CommentsList: undefined;
  CommentDetail: {comment: Comment};
};

const Stack = createNativeStackNavigator<GreetingStackParamList>();

const GreetingStack: React.FC = () => {
  return (
    <Stack.Navigator
      initialRouteName="CommentsList"
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.white,
        },
        headerTintColor: COLORS.primary,
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: FONT_SIZE.lg,
        },
        headerShadowVisible: false,
        headerBackTitle: '',
      }}>
      <Stack.Screen
        name="CommentsList"
        component={CommentsListScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CommentDetail"
        component={CommentDetailScreen}
        options={({route}) => ({
          title: (route.params as {comment: Comment}).comment.name,
          headerShown: true,
        })}
      />
    </Stack.Navigator>
  );
};

export default GreetingStack;
