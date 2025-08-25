import React from "react";
import {
  FaRegCalendarAlt,
  FaUser,
  FaRegComments
} from "react-icons/fa";
import blogHeader from "../../Assets/bg_1.png";
import blog1 from "../../Assets/blog1.png";
import blog2 from "../../Assets/blog2.png";
import blog3 from "../../Assets/blog3.png";
import person1 from "../../Assets/person1.png";
import "./Readmore.css";

const BlogDetails = () => {
  return (
    <div className="blog-details-container">
      <div className="blog-header-image">
        <img src={blogHeader} alt="Blog Header" />
        <div className="overlay-text">
          <p>Home  Blog</p>
          <h1>Blog Details</h1>
        </div>
      </div>

      <div className="blog-content-wrapper">
        <div className="blog-left">
          <h2>Organic foods is good for your health</h2>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reiciendis, eius mollitia suscipit, quisquam doloremque distinctio perferendis et doloribus unde architecto optio laboriosam porro adipisci sapiente officiis nemo accusamus ad praesentium? Esse minima nisi et. Dolore perferendis, enim praesentium omnis, iste doloremque quia officia optio deserunt molestiae voluptates soluta architecto tempora.
          </p>

          <img src={blog1} alt="blog1"className="blog-image"/>

          <p>
            Molestiae cupiditate inventore animi, maxime sapiente optio, illo est nemo veritatis repellat sunt doloribus nesciunt! Minima laborum magni reiciendis qui voluptate quisquam voluptatem soluta illo eum ullam incidunt rem assumenda eveniet eaque sequi deleniti tenetur dolore amet fugit perspiciatis ipsa, odit. Nesciunt dolor minima esse vero ut ea, repudiandae suscipit!
          </p>

          <h3>#2. Creative WordPress Themes</h3>

          <p>
            Temporibus ad error suscipit exercitationem hic molestiae totam obcaecati rerum, eius aut, in. Exercitationem atque quidem tempora maiores ex architecto voluptatum aut officia doloremque. Error dolore voluptas, omnis molestias odio dignissimos culpa ex earum nisi consequatur quos odit quasi repellat qui officiis reiciendis incidunt hic non? Debitis commodi aut, adipisci.
          </p>
           <img src={blog2} alt="blog1"className="blog-image"/>
          <p>
            Quisquam esse aliquam fuga distinctio, quidem delectus veritatis reiciendis. Nihil explicabo quod, est eos ipsum. Unde aut non tenetur tempore, nisi culpa voluptate maiores officiis quis vel ab consectetur suscipit veritatis nulla quos quia aspernatur perferendis, libero sint. Error, velit, porro. Deserunt minus, quibusdam iste enim veniam, modi rem maiores.
          </p>

          <p>
            Odit voluptatibus, eveniet vel nihil cum ullam dolores laborum, quo velit commodi rerum eum quidem pariatur! Quia fuga iste tenetur, ipsa vel nisi in dolorum consequatur, veritatis porro explicabo soluta commodi libero voluptatem similique id quidem? Blanditiis voluptates aperiam non magni. Reprehenderit nobis odit inventore, quia laboriosam harum excepturi ea.
          </p>

          <p>
            Adipisci vero culpa, eius nobis soluta. Dolore, maxime ullam ipsam quidem, dolor distinctio similique asperiores voluptas enim, exercitationem ratione aut adipisci modi quod quibusdam iusto, voluptates beatae iure nemo itaque laborum. Consequuntur et pariatur totam fuga eligendi vero dolorum provident. Voluptatibus, veritatis. Beatae numquam nam ab voluptatibus culpa, tenetur recusandae!
          </p>

          <p>
            Voluptas dolores dignissimos dolorum temporibus, autem aliquam ducimus at officia adipisci quasi nemo a perspiciatis provident magni laboriosam repudiandae iure iusto commodi debitis est blanditiis alias laborum sint dolore. Dolores, iure, reprehenderit. Error provident, pariatur cupiditate soluta doloremque aut ratione. Harum voluptates mollitia illo minus praesentium, rerum ipsa debitis, inventore?
          </p>

          
          <div className="blog-tags">
            <a href="#">Life</a>
            <a href="#">Sport</a>
            <a href="#">Tech</a>
            <a href="#">Travel</a>
          </div>

         
          <div className="author-box">
             <img src={person1} alt="blog1"className="blog-image"/>
            <div className="author-content">
              <h4>Lance Smith</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus itaque, autem necessitatibus voluptate quod mollitia delectus aut, sunt placeat nam vero culpa sapiente consectetur similique, inventore eos fugit cupiditate numquam!
              </p>
            </div>
          </div>

        
          <div className="comments-section">
            <h3>6 Comments</h3>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="comment">
                 <img src={person1} alt="blog1"className="blog-image"/>
                <div className="comment-content">
                  <h4>John Doe</h4>
                  <span>June 27, 2018 at 2:21pm</span>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur quidem laborum necessitatibus, ipsam impedit vitae autem, eum officia, fugiat saepe enim sapiente iste iure! Quam voluptas earum impedit necessitatibus, nihil?
                  </p>
                  <a href="#">Reply</a>
                </div>
              </div>
            ))}
          </div>

          {/* Leave a Comment */}
          <div className="leave-comment">
            <h3>Leave a comment</h3>
            <form>
              <input type="text" placeholder="Name *" />
              <input type="email" placeholder="Email *" />
              <input type="text" placeholder="Website" />
              <textarea placeholder="Message"></textarea>
              <button type="submit">Submit</button>
            </form>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="blog-right">
          {/* Search */}
          <div className="sidebar-section">
            <h3>Search</h3>
            <input type="text" placeholder="Search" className="search-input" />
          </div>

          {/* Categories */}
          <div className="sidebar-section">
            <h3>Categories</h3>
            <ul>
              <li>Vegetables (12)</li>
              <li>Fruits (22)</li>
              <li>Juice (37)</li>
              <li>Dries (42)</li>
            </ul>
          </div>

          {/* Recent Posts */}
          <div className="sidebar-section">
            <h3>Recent Blog</h3>
            {[blog1, blog2, blog3].map((img, index) => (
              <div key={index} className="recent-post">
                <img src={img} alt={`Blog ${index + 1}`} className="recent-post-img" />
                <div className="recent-post-content">
                  <p>Sample blog excerpt for post {index + 1}</p>
                  <div className="recent-post-info">
                    <div className="info-item">
                      <FaRegCalendarAlt />
                      <span>April 09, 2019</span>
                    </div>
                    <div className="info-item">
                      <FaUser />
                      <span>Admin</span>
                    </div>
                    <div className="info-item">
                      <FaRegComments />
                      <span>19</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Tag Cloud */}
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

          {/* Sidebar Paragraph */}
          <div className="sidebar-section">
            <h3>Paragraph</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus itaque, autem necessitatibus voluptate quod mollitia delectus aut, sunt placeat nam vero culpa sapiente consectetur similique...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
