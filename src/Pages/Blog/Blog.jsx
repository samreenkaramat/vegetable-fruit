import React from 'react';
import blogHeader from '../../Assets/bg_1.png';
import "./Blog.css";
import blog1 from '../../Assets/blog1.png';
import blog2 from '../../Assets/blog2.png';
import blog3 from '../../Assets/blog3.png';
import blog4 from '../../Assets/blog4.png';
import blog5 from '../../Assets/blog5.png';
import blog6 from '../../Assets/blog6.png';
import { FaRegCalendarAlt, FaUser, FaRegComments } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Blog = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="shop-header-image">
        <img src={blogHeader} alt="Shop Header" />
        <div className="overlay-text">
          <p>Home Blog </p>
          <h1>Blog</h1>
        </div>
      </div>

      <div className="blog-layout">
        
        <div className="blog-left">
          <div className="blog-post">
            <img src={blog1} alt="Post 1" />
            <div className="blog-info">
              <p>July 20, 2019 Admin 3 <FaRegComments /></p>
              <h2>Even the all-powerful Pointing has no control</h2>
              <p>Far far away, behind the word mountains, far from the countries<br />
                Vokalia and Consonantia, there live the blind<br />
                texts.</p>
              <button onClick={() => navigate("/Readmore")}>Read More</button>
            </div>
          </div>

         
          <div className="blog-post">
            <img src={blog2} alt="Post 2" />
            <div className="blog-info">
              <p>July 20, 2019 Admin 3 <FaRegComments /></p>
              <h2>Even the all-powerful Pointing has no control</h2>
              <p>Far far away, behind the word mountains, far from the countries<br />
                Vokalia and Consonantia, there live the blind<br />
                texts.</p>
              <button onClick={() => navigate("/Readmore")}>Read More</button>
            </div>
          </div>

        
          <div className="blog-post">
            <img src={blog3} alt="Post 3" />
            <div className="blog-info">
              <p>July 22, 2019 Admin 2 <FaRegComments /></p>
              <h2>Even the all-powerful Pointing has no control</h2>
              <p>Far far away, behind the word mountains, far from the countries<br />
                Vokalia and Consonantia, there live the blind<br />
                texts.</p>
              <button onClick={() => navigate("/Readmore")}>Read More</button>
            </div>
          </div>

      
          <div className="blog-post">
            <img src={blog4} alt="Post 4" />
            <div className="blog-info">
              <p>July 23, 2019 Admin 6 <FaRegComments /></p>
              <h2>Even the all-powerful Pointing has no control</h2>
              <p>Far far away, behind the word mountains, far from the countries<br />
                Vokalia and Consonantia, there live the blind<br />
                texts.</p>
              <button onClick={() => navigate("/Readmore")}>Read More</button>
            </div>
          </div>

       
          <div className="blog-post">
            <img src={blog5} alt="Post 5" />
            <div className="blog-info">
              <p>July 24, 2019 Admin 1 <FaRegComments /></p>
              <h2>Even the all-powerful Pointing has no control</h2>
              <p>Far far away, behind the word mountains, far from the countries<br />
                Vokalia and Consonantia, there live the blind<br />
                texts.</p>
              <button onClick={() => navigate("/Readmore")}>Read More</button>
            </div>
          </div>

         
          <div className="blog-post">
            <img src={blog6} alt="Post 6" />
            <div className="blog-info">
              <p>July 25, 2019 Admin 4 <FaRegComments /></p>
              <h2>Even the all-powerful Pointing has no control</h2>
              <p>Far far away, behind the word mountains, far from the countries<br />
                Vokalia and Consonantia, there live the blind<br />
                texts.</p>
              <button onClick={() => navigate("/Readmore")}>Read More</button>
            </div>
          </div>
        </div>

       
        <div className="blog-right">
          
          <div className="sidebar-section">
            <h3>Search</h3>
            <input type="text" placeholder="Search" className="search-input" />
          </div>

         
          <div className="sidebar-section">
            <h3>Categories</h3>
            <ul>
              <li>Vegetables (12)</li>
              <li>Fruits (22)</li>
              <li>Juice (37)</li>
              <li>Dries (42)</li>
            </ul>
          </div>

        
          <div className="sidebar-section">
            <h3>Recent Blog</h3>

            <div className="recent-post">
              <img src={blog1} alt="Blog 1" className="recent-post-img" />
              <div className="recent-post-content">
                <p>Even the all-powerful Pointing has no control about the blind texts</p>
                <div className="recent-post-info">
                  <div className="info-item"><FaRegCalendarAlt /><span>April 09, 2019</span></div>
                  <div className="info-item"><FaUser /><span>Admin</span></div>
                  <div className="info-item"><FaRegComments /><span>19</span></div>
                </div>
              </div>
            </div>

            <div className="recent-post">
              <img src={blog2} alt="Blog 2" className="recent-post-img" />
              <div className="recent-post-content">
                <p>Far far away, behind the word mountains, far from the countries</p>
                <div className="recent-post-info">
                  <div className="info-item"><FaRegCalendarAlt /><span>April 09, 2019</span></div>
                  <div className="info-item"><FaUser /><span>Admin</span></div>
                  <div className="info-item"><FaRegComments /><span>19</span></div>
                </div>
              </div>
            </div>

            <div className="recent-post">
              <img src={blog3} alt="Blog 3" className="recent-post-img" />
              <div className="recent-post-content">
                <p>Separated they live in Bookmarksgrove right at the coast</p>
                <div className="recent-post-info">
                  <div className="info-item"><FaRegCalendarAlt /><span>April 09, 2019</span></div>
                  <div className="info-item"><FaUser /><span>Admin</span></div>
                  <div className="info-item"><FaRegComments /><span>19</span></div>
                </div>
              </div>
            </div>
          </div>

       
          <div className="sidebar-section">
            <h3>Tag Cloud</h3>
            <div className="tags">
              <span>fruits</span>
              <span>tomatoe</span>
              <span>mango</span>
              <span>apple</span>
              <span>carrots</span>
              <span>orange</span>
              <span>pepper</span>
              <span>eggplant</span>
            </div>
          </div>

        
          <div className="sidebar-section">
            <h3>Paragraph</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus itaque,
              autem necessitatibus voluptate quod mollitia delectus aut, sunt placeat nam
              vero culpa sapiente consectetur similique, inventore eos fugit cupiditate
              numquam!
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Blog;
