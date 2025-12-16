import { AudioOutlined } from '@ant-design/icons';
import { Input, Space, Button } from 'antd';
import React from 'react';
import { useState } from 'react';
import { Modal } from 'antd';
// import { useState } from 'react';
import AddNew from './AddUser';
const { Search } = Input;

const onSearch = (value) => console.log(value);

// 统一按钮尺寸
const buttonStyle = {
    width: '120px',
    height: '40px',
};

const App = () => {

    const [open, setOpen] = useState(false);

    const showModal = () => {
        setOpen(true);
    };
    const handleOk = () => {
        // setModalText('The modal will be closed after two seconds');
        setOpen(false);
    };
    const handleCancel = () => {
        console.log('Clicked cancel button');
        setOpen(false);
    };



    return (
        <Space direction="horizontal">
            <Search
                placeholder="请输入用户名"
                allowClear
                enterButton={
                    <Button type="primary" style={buttonStyle}>
                        查询用户
                    </Button>
                }
                size="large"
                onSearch={onSearch}
            />

            <Button type="primary" onClick={showModal}>
                添加用户
            </Button>
            <Modal
                title="添加用户"
                open={open}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <AddNew />
            </Modal>
        </Space>
    );
}

export default App;
