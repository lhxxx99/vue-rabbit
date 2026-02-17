import request from '@/utils/http'

export const getorderAPI = (id) => {
  return request({
    url: `/member/order/${id}`
  })
}
